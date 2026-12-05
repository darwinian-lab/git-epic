import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import type { HistorySnapshot } from '../src/history-snapshot.js';
import { renderMural } from '../src/render-mural.js';

const fixturePath = process.argv.at(2);
const outputPathArgument = process.argv.at(3);
if (!fixturePath) {
  console.error('usage: pnpm render-mural <fixture-path> [output-path]');
  process.exit(1);
}

const snapshot = JSON.parse(readFileSync(fixturePath, 'utf8')) as HistorySnapshot;
const outputPath = outputPathArgument ?? join('temp', `${basename(fixturePath, '.json')}.svg`);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, renderMural(snapshot));
console.log(outputPath);
