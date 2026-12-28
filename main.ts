import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I'm grinding slowly this Monday morning. Every bean insists on one last phone call.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
