// Smoke test: config live-vps bisa dimuat dan package.json konsisten.
// Fixture env disetel SEBELUM require karena config baca env saat dimuat.
process.env.BOTWA_BOT_NUMBER = '6281234567890';
process.env.BOTWA_OWNER_NUMBER = '6281234567890';
process.env.BOTWA_OWNER_LID = '123456789012345';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const config = require('../config');

test('config memuat nilai live-vps yang diharapkan', () => {
    assert.equal(config.botName, 'CLARYN');
    assert.equal(config.prefix, '.');
    assert.equal(config.timezone, 'Asia/Jakarta');
    assert.equal(typeof config.botNumber, 'string');
    assert.ok(config.botNumber.startsWith('62'));
    assert.equal(config.botNumber, '6281234567890');
    assert.equal(typeof config.ownerNumber, 'string');
    assert.equal(config.ownerNumber, '6281234567890');
    assert.ok(Array.isArray(config.ai.providers));
    assert.ok(config.ai.providers.length > 0);
    assert.equal(typeof config.ai.model, 'string');
});

test('package.json punya script test dan engines Node >= 22', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
    assert.equal(pkg.scripts.test, 'node --test');
    assert.match(pkg.engines.node, />=\s*22/);
});
