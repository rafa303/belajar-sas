// Pemakaian: node tools/validate-soal.js soal/<id>.js <jumlahPG> <jumlahPGK> <jumlahUraian>
const fs = require('fs');
const vm = require('vm');

const [file, nPg, nPgk, nEssay] = process.argv.slice(2);
if (!file) {
  console.error('Pemakaian: node tools/validate-soal.js soal/<id>.js <pg> <pgk> <uraian>');
  process.exit(2);
}
const expected = { pg: Number(nPg), pgk: Number(nPgk), essay: Number(nEssay) };
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });

const bank = sandbox.window.SAS_QUESTIONS || {};
const ids = Object.keys(bank);
const errors = [];
if (ids.length !== 1) errors.push(`Harus tepat 1 id mapel di SAS_QUESTIONS, ditemukan: ${ids.join(', ') || '-'}`);
const list = bank[ids[0]] || [];
const total = expected.pg + expected.pgk + expected.essay;
if (list.length !== total) errors.push(`Jumlah soal ${list.length}, seharusnya ${total}`);

const count = { pg: 0, pgk: 0, essay: 0 };
const dist = {};
list.forEach((q, i) => {
  const tag = `Soal #${i + 1}`;
  if (q.no !== i + 1) errors.push(`${tag}: field no=${q.no}, seharusnya ${i + 1}`);
  if (!['pg', 'pgk', 'essay'].includes(q.type)) { errors.push(`${tag}: type tidak valid (${q.type})`); return; }
  count[q.type]++;
  if (typeof q.stem !== 'string' || q.stem.trim().length < 15) errors.push(`${tag}: stem kosong/terlalu pendek`);
  if (!/^C[1-6]$/.test(q.level || '')) errors.push(`${tag}: level kognitif harus C1..C6`);
  if (q.type === 'pg') {
    if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`${tag}: PG harus punya 4 opsi`);
    else {
      if (new Set(q.options.map((o) => String(o).trim())).size !== 4) errors.push(`${tag}: opsi PG ada yang kembar`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) errors.push(`${tag}: answer harus 0..3`);
      else dist[q.answer] = (dist[q.answer] || 0) + 1;
    }
    if (!q.explanation || q.explanation.length < 20) errors.push(`${tag}: explanation kurang`);
  }
  if (q.type === 'pgk') {
    if (!Array.isArray(q.options) || q.options.length !== 5) errors.push(`${tag}: PG Kompleks harus punya 5 opsi`);
    if (!Array.isArray(q.answers) || q.answers.length < 2 || q.answers.length > 3 ||
        new Set(q.answers).size !== q.answers.length || q.answers.some((a) => !Number.isInteger(a) || a < 0 || a > 4)) {
      errors.push(`${tag}: answers harus 2-3 indeks unik 0..4`);
    }
    if (!/pilih\s+(dua|tiga|2|3)|choose\s+(two|three|2|3)|اختر/i.test(q.stem || '')) errors.push(`${tag}: stem PGK harus menyebut "Pilih dua/tiga jawaban"`);
    if (!q.explanation || q.explanation.length < 20) errors.push(`${tag}: explanation kurang`);
  }
  if (q.type === 'essay') {
    if (!q.rubric || q.rubric.length < 40) errors.push(`${tag}: rubric kurang detail`);
  }
});

['pg', 'pgk', 'essay'].forEach((t) => {
  if (count[t] !== expected[t]) errors.push(`Jumlah ${t}=${count[t]}, seharusnya ${expected[t]}`);
});

console.log(`Total: ${list.length} | pg=${count.pg} pgk=${count.pgk} essay=${count.essay}`);
console.log('Sebaran kunci PG (0=A,1=B,2=C,3=D):', JSON.stringify(dist));
if (errors.length) {
  console.log(`\nGAGAL (${errors.length} masalah):`);
  errors.forEach((e) => console.log(' - ' + e));
  process.exit(1);
}
console.log('OK: struktur valid.');
