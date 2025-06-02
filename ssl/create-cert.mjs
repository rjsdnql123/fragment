import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { certificateFor } from 'devcert';
import { DOMAINS } from './domains.mjs';
import { deleteSSL } from './delete-ssl.mjs';

const certPath = './certs';

const createCert = async () => {
  try {
    await deleteSSL();
    if (!existsSync(certPath)) mkdirSync(certPath);

    const { key, cert, caPath } = await certificateFor(DOMAINS, { getCaPath: true });
    writeFileSync(`${certPath}/tls.key`, key);
    writeFileSync(`${certPath}/tls.cert`, cert);
    writeFileSync(`${certPath}/.capath`, caPath);
    console.log('SSL 인증서 생성 완료:', certPath);
  } catch (err) {
    console.error('SSL 인증서 생성 실패:', err.message);
    process.exit(1);
  }
};

createCert();
