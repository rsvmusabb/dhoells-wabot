// Unit test: formatter WhatsApp live-vps, tanpa socket.
// Kasus diambil dari src/utils/test_waFormat.js yang sudah ada di repo.
const test = require('node:test');
const assert = require('node:assert/strict');
const { formatWhatsAppText: f, splitWhatsAppMessage, MAX_WA_LEN } = require('../src/utils/waFormat');

test('angka Rp diformat, angka di tanggal dan versi tidak diubah', () => {
    assert.equal(f('Harganya Rp 250000, dan total 1500000.'), 'Harganya Rp 250.000, dan total 1.500.000.');
    assert.equal(
        f('Nilai 1234,5 dan versi 10.0.26300 IP 100.87.181.9 tanggal 2026-11-09 jam 07:30'),
        'Nilai 1234,5 dan versi 10.0.26300 IP 100.87.181.9 tanggal 2026-11-09 jam 07:30'
    );
});

test('bold markdown jadi *tebal* WhatsApp', () => {
    assert.equal(f('**Tugas** penting\n## Jadwal Kuliah'), '*Tugas* penting\n\n*Jadwal Kuliah*');
});

test('isi blok kode tidak diubah', () => {
    const code = f('```c\nint x = 1500000;\nif (a | b) { }\n```');
    assert.ok(code.includes('1500000'));
    assert.ok(code.includes('a | b'));
    assert.ok(code.startsWith('```\nint'));
});

test('teks kosong menghasilkan string kosong', () => {
    assert.equal(f(''), '');
    assert.equal(f(null), '');
});

test('pesan panjang dipecah, tiap potongan dalam batas WA', () => {
    const chunks = splitWhatsAppMessage('a'.repeat(5000));
    assert.ok(chunks.length > 1);
    for (const chunk of chunks) assert.ok(chunk.length <= MAX_WA_LEN);
    assert.equal(splitWhatsAppMessage('halo').length, 1);
});
