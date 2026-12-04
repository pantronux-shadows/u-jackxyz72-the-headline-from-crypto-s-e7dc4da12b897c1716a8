import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', 'Crypto dies, liquidators recover $38 from last exchange’s vending machine', 'utf8');
