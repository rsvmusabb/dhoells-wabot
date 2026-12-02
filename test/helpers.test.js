// Unit test: helper murni live-vps, tanpa socket WhatsApp.
// Fixture: nomor/LID contoh untuk test, BUKAN nomor asli.
// Env disetel SEBELUM require karena ownerGate/config baca env saat dimuat.
process.env.BOTWA_OWNER_NUMBER = '6281234567890';
process.env.BOTWA_OWNER_LID = '123456789012345';
process.env.BOTWA_BOT_NUMBER = '6281234567890';
const test = require('node:test');
const assert = require('node:assert/strict');
const {
    OWNER_NUMBER, normalizePhoneNumber, isOwnerNumber, isOwnerIdentity, isReservedIdentityName,
} = require('../src/utils/ownerGate');
const {
    cleanJid, extractNumber, formatPhoneNumber, phoneToJid, isGroupJid, isLid,
} = require('../src/utils/jidHelper');
const { generateSuperStrongPassword } = require('../src/utils/passwordHelper');
const { parseMatkulTime, getScheduleAnalysisForDay } = require('../src/utils/scheduleHelper');
const { formatUptime, getFormattedTime } = require('../src/utils/timeHelper');

test('ownerGate hanya mengakui nomor dan LID owner', () => {
    assert.equal(OWNER_NUMBER, '6281234567890');
    assert.equal(normalizePhoneNumber('081234567890'), '6281234567890');
    assert.equal(normalizePhoneNumber('6281234567890'), '6281234567890');
    assert.equal(isOwnerNumber('6281234567890'), true);
    assert.equal(isOwnerNumber('123456789012345'), true);
    assert.equal(isOwnerNumber('628999999999'), false);
    assert.equal(isOwnerNumber(null), false);
    assert.equal(isOwnerIdentity({ resolvedNumber: '6281234567890' }), true);
    assert.equal(isOwnerIdentity({ resolvedNumber: '628999999999' }), false);
    assert.equal(isReservedIdentityName('Musa'), true);
    assert.equal(isReservedIdentityName('Musafir'), false);
});

test('jidHelper memformat nomor dan JID', () => {
    assert.equal(formatPhoneNumber('081234567890'), '6281234567890');
    assert.equal(phoneToJid('081234567890'), '6281234567890@s.whatsapp.net');
    assert.equal(phoneToJid(''), '');
    assert.equal(isGroupJid('123@g.us'), true);
    assert.equal(isGroupJid('123@s.whatsapp.net'), false);
    assert.equal(isLid('123@lid'), true);
    assert.equal(extractNumber('62812@s.whatsapp.net'), '62812');
    assert.equal(cleanJid('62812:123@s.whatsapp.net'), '62812@s.whatsapp.net');
});

test('passwordHelper menghasilkan password sesuai panjang dan batas', () => {
    const pw = generateSuperStrongPassword(16);
    assert.equal(pw.length, 16);
    assert.equal(pw.hasUppercase, true);
    assert.equal(pw.hasLowercase, true);
    assert.equal(pw.hasNumbers, true);
    assert.equal(pw.hasSymbols, true);
    assert.ok(pw.entropyBits > 0);
    assert.equal(generateSuperStrongPassword(8).length, 12);
    assert.equal(generateSuperStrongPassword(100).length, 64);
});

test('scheduleHelper mem-parsing shift dan jadwal 2IA13', () => {
    const flex = parseMatkulTime('-');
    assert.equal(flex.isFlexible, true);
    const shift = parseMatkulTime('1/2');
    assert.equal(shift.isFlexible, false);
    assert.equal(shift.startM, 450);
    assert.equal(shift.endM, 570);
    assert.equal(shift.startStr, '07.30');
    assert.equal(shift.endStr, '09.30');
    assert.equal(shift.reminder30M, 420);
    const senin = getScheduleAnalysisForDay('2IA13', 'Senin', 0);
    assert.equal(senin.className, '2IA13');
    assert.ok(senin.allToday.length > 0);
    assert.ok(senin.nextCourse);
    assert.equal(getScheduleAnalysisForDay('2IA99', 'Senin', 0).allToday.length, 0);
});

test('timeHelper memformat uptime dan waktu WIB', () => {
    assert.equal(formatUptime(0), '0s');
    assert.equal(formatUptime(3661), '1j 1m 1s');
    assert.equal(formatUptime(90061), '1d 1j 1m 1s');
    const now = getFormattedTime();
    assert.equal(typeof now.hari, 'string');
    assert.equal(typeof now.tanggal, 'string');
    assert.match(now.jam, /^\d{2}:\d{2}:\d{2}$/);
});
