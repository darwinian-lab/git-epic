import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

const LINTED_FILES: readonly string[] = ['src/index.ts', 'scripts/serve.ts'];
const REPOSITORY_ROOT = resolve(import.meta.dirname, '../..');
const ERROR_SEVERITY = 2;
const OFF_SEVERITY = 0;
const SUPPRESSION_DIRECTIVE = ['eslint', 'disable'].join('-');

interface ResolvedConfiguration {
  rules: Record<string, unknown>;
  languageOptions: { parserOptions: { project?: unknown } };
}

async function resolveConfigurationFor(filePath: string): Promise<ResolvedConfiguration> {
  const eslint = new ESLint({ cwd: REPOSITORY_ROOT });
  return (await eslint.calculateConfigForFile(join(REPOSITORY_ROOT, filePath))) as ResolvedConfiguration;
}

async function resolveRulesFor(filePath: string): Promise<Record<string, unknown>> {
  return (await resolveConfigurationFor(filePath)).rules;
}

function severityOf(ruleEntry: unknown): number {
  const severity: unknown = Array.isArray(ruleEntry) ? ruleEntry[0] : ruleEntry;
  if (severity === 'off') return OFF_SEVERITY;
  if (severity === 'warn') return 1;
  if (severity === 'error') return ERROR_SEVERITY;
  return Number(severity);
}

function optionsOf(ruleEntry: unknown): unknown[] {
  return Array.isArray(ruleEntry) ? (ruleEntry as unknown[]).slice(1) : [];
}

function rulesDisabledByPreset(): string[] {
  const presetConfigs = tsPlugin.configs['flat/strict-type-checked'] as unknown as { rules?: Record<string, unknown> }[];
  return presetConfigs.flatMap((config) =>
    Object.entries(config.rules ?? {})
      .filter(([, entry]) => severityOf(entry) === OFF_SEVERITY)
      .map(([ruleName]) => ruleName),
  );
}

function listTypeScriptFiles(directory: string): string[] {
  return readdirSync(join(REPOSITORY_ROOT, directory), { withFileTypes: true }).flatMap((entry) => {
    const relativePath = join(directory, entry.name);
    if (entry.isDirectory()) return listTypeScriptFiles(relativePath);
    return relativePath.endsWith('.ts') ? [relativePath] : [];
  });
}

describe('lint configuration', () => {
  describe.each(LINTED_FILES)('%s', (filePath) => {
    it.each([
      '@typescript-eslint/no-floating-promises',
      '@typescript-eslint/no-unnecessary-condition',
      '@typescript-eslint/no-unsafe-assignment',
    ])('enforces %s as an error', async (ruleName) => {
      const rules = await resolveRulesFor(filePath);
      expect(severityOf(rules[ruleName])).toBe(ERROR_SEVERITY);
    });

    it('bans Math.random as an error', async () => {
      const entry = (await resolveRulesFor(filePath))['no-restricted-properties'];
      expect(severityOf(entry)).toBe(ERROR_SEVERITY);
      expect(optionsOf(entry)).toContainEqual(expect.objectContaining({ object: 'Math', property: 'random' }));
    });

    it('lints with type information', async () => {
      const configuration = await resolveConfigurationFor(filePath);
      expect(configuration.languageOptions.parserOptions.project).toBeTruthy();
    });

    it('turns no rule off beyond what the strict-type-checked preset does', async () => {
      const rules = await resolveRulesFor(filePath);
      const presetDisabledRules = rulesDisabledByPreset();
      const disabledRules = Object.entries(rules)
        .filter(([ruleName, entry]) => severityOf(entry) === OFF_SEVERITY && !presetDisabledRules.includes(ruleName))
        .map(([ruleName]) => ruleName);
      expect(disabledRules).toEqual([]);
    });
  });

  it('runs the lint script over src and scripts', () => {
    const manifest = JSON.parse(readFileSync(join(REPOSITORY_ROOT, 'package.json'), 'utf8')) as {
      scripts: { lint: string };
    };
    const lintArguments = manifest.scripts.lint.split(/\s+/);
    expect(lintArguments).toContain('src');
    expect(lintArguments).toContain('scripts');
  });

  it('has no suppression directives in src or scripts', () => {
    const filesWithSuppressions = ['src', 'scripts']
      .flatMap(listTypeScriptFiles)
      .filter((filePath) => readFileSync(join(REPOSITORY_ROOT, filePath), 'utf8').includes(SUPPRESSION_DIRECTIVE));
    expect(filesWithSuppressions).toEqual([]);
  });
});
