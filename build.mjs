// Optional. Run "node build.mjs" after editing files in src/.
// This rebuilds index.html from the source files, including the offline exporter.
import { readFileSync, writeFileSync } from 'node:fs';

function source(name) {
  return readFileSync(new URL('./src/' + name, import.meta.url), 'utf8')
    .replaceAll('\r\n', '\n');
}
const output = new URL('./index.html', import.meta.url);
const parts = ['style.css', 'physics.js', 'render.js', 'run.js'];
let page = source('template.html');
for (const name of parts) {
  const token = '{{' + name + '}}';
  if (page.split(token).length !== 2) {
    throw new Error('Expected exactly one ' + token + ' in src/template.html');
  }
  page = page.replace(token, () => source(name));
}

if (process.argv.includes('--check')) {
  const onDisk = readFileSync(output, 'utf8').replaceAll('\r\n', '\n');
  if (page !== onDisk) {
    throw new Error('index.html differs from src/. Check any direct edits before you rebuild.');
  }
  console.log('index.html matches the source files.');
} else {
  writeFileSync(output, page);
  console.log('Built index.html. Open it in your browser to try the changes.');
}
