import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { detailServices } from '../src/data/services/index.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const entries = detailServices.map((service) => {
  const title = JSON.stringify(service.seoTitle);
  const description = JSON.stringify(service.seoDescription);
  return `  ${JSON.stringify(service.slug)}: [\n    ${title},\n    ${description},\n  ],`;
}).join('\n');

const source = `// Метаданные страниц услуг. Сгенерировано из src/data/services/*.js.
// Держим отдельно, чтобы не тянуть весь контент услуг в основной бандл.

export const serviceSeo = {
${entries}
};
`;

const target = resolve(root, 'src/data/serviceSeo.js');
writeFileSync(target, source, 'utf8');
console.log(`serviceSeo.js: ${detailServices.length} services -> ${target}`);
