import { readFileSync } from 'fs';

const filePath = new URL('./db.json', import.meta.url);

const db = JSON.parse(readFileSync(filePath, 'utf-8'));

export default db;