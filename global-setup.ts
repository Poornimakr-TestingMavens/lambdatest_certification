import fs from 'fs-extra';
import path from 'path';

export default async function globalSetup() {
  await fs.ensureDir(path.join(__dirname, '.artifacts'));
  console.log(' Created artifacts folder');
}
