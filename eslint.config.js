import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';

const typeScriptFiles = ['src/**/*.ts', 'scripts/**/*.ts'];

export default [
  ...tsPlugin.configs['flat/strict-type-checked'].map((config) => ({
    ...config,
    files: typeScriptFiles,
  })),
  {
    files: typeScriptFiles,
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'no-restricted-properties': [
        'error',
        {
          object: 'Math',
          property: 'random',
          message: 'Use createSeededRandom — rendering must be deterministic.',
        },
      ],
    },
  },
];
