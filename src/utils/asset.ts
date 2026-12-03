// Endereço de um arquivo de /public com a versão do conteúdo (ex.: /css/style.css?v=3f9a1c2b).
// Quando o arquivo muda, o endereço muda e o navegador baixa a versão nova, mesmo com cache
// (o servidor deixa CSS/JS em cache por horas). Calculado no build — não precisa atualizar à mão.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const versions = new Map<string, string>();

export function asset(url: string): string {
  if (!versions.has(url)) {
    const content = fs.readFileSync(path.join(process.cwd(), 'public', url));
    versions.set(url, createHash('sha256').update(content).digest('hex').slice(0, 8));
  }
  return `${url}?v=${versions.get(url)}`;
}
