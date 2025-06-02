import readline from 'readline';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const domainsPath = path.join(__dirname, 'domains.mjs');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const question = (q) => new Promise((resolve) => rl.question(q, resolve));

async function main() {
  const domain = await question('추가할 도메인 입력: ');
  rl.close();

  let content = fs.readFileSync(domainsPath, 'utf8');
  const regex = /export const DOMAINS = \[(.*?)\];/s;
  const match = content.match(regex);

  const current = match[1]
    .split(',')
    .map((s) => s.trim().replace(/^['"`](.*)['"`]$/, '$1'))
    .filter(Boolean);

  if (current.includes(domain)) {
    console.log('이미 존재하는 도메인입니다.');
    return;
  }

  current.push(domain);
  const updated = current.map((d) => `  '${d}'`).join(',\n');
  fs.writeFileSync(domainsPath, content.replace(regex, `export const DOMAINS = [\n${updated}\n];`));
  console.log(`추가 완료: ${domain}`);
  console.log('SSL 재발급: node ssl/create-cert.mjs');
}

main().catch(console.error);
