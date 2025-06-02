import { promises as fs } from 'fs';
import { join } from 'path';

const userHome = process.env.HOME || process.env.USERPROFILE;
const devcertPaths = [
  join(userHome, 'Library', 'Application Support', 'devcert'),
  join(userHome, '.devcert'),
];

export const deleteSSL = async () => {
  for (const dir of devcertPaths) {
    try {
      await fs.access(dir);
      await fs.rm(dir, { recursive: true, force: true });
      console.log(`삭제 완료: ${dir}`);
    } catch {
      console.log(`없음 (스킵): ${dir}`);
    }
  }
  console.log('devcert 정리 완료');
};

deleteSSL().catch(console.error);
