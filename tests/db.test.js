'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

// Browser storage polyfills for isolated Node test execution
function createStorage() {
    const store = Object.create(null);
    return {
        getItem: (k) => (k in store ? store[k] : null),
        setItem: (k, v) => { store[k] = String(v); },
        removeItem: (k) => { delete store[k]; },
        clear: () => { for (const k of Object.keys(store)) delete store[k]; }
    };
}

global.localStorage = createStorage();
global.sessionStorage = createStorage();

const { DB, EMISSION_FACTORS, COIN_TRIGGERS } = require('../js/db.js');

test('IPCC AR5 emission factors and Eco-Coin triggers match specification', () => {
    assert.equal(EMISSION_FACTORS.diesel, 2.68);
    assert.equal(EMISSION_FACTORS.petrol, 2.31);
    assert.equal(EMISSION_FACTORS.lpg, 1.51);
    assert.equal(EMISSION_FACTORS.natural_gas, 2.04);
    assert.equal(EMISSION_FACTORS.coal, 2.42);
    assert.equal(EMISSION_FACTORS.furnace_oil, 3.15);
    assert.equal(EMISSION_FACTORS.biomass, 0.41);
    assert.equal(EMISSION_FACTORS.electricity, 0.82);
    assert.equal(COIN_TRIGGERS.REGISTER, 100);
    assert.equal(COIN_TRIGGERS.FIRST_REPORT, 200);
});

test('DB.calculateCarbon computes exact totals and assigns A+ through D grades', () => {
    const resA = DB.calculateCarbon(
        [
            { fuel_type: 'diesel', quantity: 400 },
            { fuel_type: 'electricity', quantity: 150 }
        ],
        1000
    );
    assert.equal(resA.totalCO2e, 1195.0);
    assert.equal(resA.co2ePerUnit, 1.195);
    assert.equal(resA.score, 'A');

    assert.equal(DB.calculateCarbon([{ fuel_type: 'electricity', quantity: 50 }], 100).score, 'A+');
    assert.equal(DB.calculateCarbon([{ fuel_type: 'diesel', quantity: 100 }], 100).score, 'B');
    assert.equal(DB.calculateCarbon([{ fuel_type: 'diesel', quantity: 300 }], 100).score, 'C');
    assert.equal(DB.calculateCarbon([{ fuel_type: 'coal', quantity: 500 }], 100).score, 'D');
});

test('DB.calculateCarbon safely handles zero batchSize, negative quantity, and unknown fuel', () => {
    const safe = DB.calculateCarbon(
        [
            { fuel_type: 'diesel', quantity: -100 },
            { fuel_type: 'nonexistent', quantity: 500 }
        ],
        0
    );
    assert.equal(safe.totalCO2e, 0);
    assert.equal(safe.co2ePerUnit, 0);
    assert.ok(Number.isFinite(safe.co2ePerUnit));
});

test('DB.login authenticates seeded company and admin accounts and rejects invalid credentials', () => {
    const companyRes = DB.login('company1@ecomark.com', 'company123');
    assert.equal(companyRes.success, true);
    assert.equal(companyRes.user.role, 'company');

    const adminRes = DB.login('admin@ecomark.com', 'admin');
    assert.equal(adminRes.success, true);
    assert.equal(adminRes.user.role, 'admin');

    const badPass = DB.login('company1@ecomark.com', 'wrongpass');
    assert.equal(badPass.success, false);

    const unknown = DB.login('nobody@ecomark.com', 'company123');
    assert.equal(unknown.success, false);
});

test('DB.register creates new facility with +100 ECT and blocks duplicate emails', () => {
    const reg = DB.register('Test Green Alloys', 'test_alloys@ecomark.com', 'secret123', 'Steel Manufacturing', 'Pune');
    assert.equal(reg.success, true);
    assert.equal(reg.user.ecoCoins, 100);

    const dup = DB.register('Duplicate', 'test_alloys@ecomark.com', 'secret123', 'Textile', 'Surat');
    assert.equal(dup.success, false);
});

test('DB.submitReport updates product, awards Eco-Coins, and writes tamper-evident audit hash', () => {
    const beforeIntegrity = DB.verifyAuditIntegrity();
    assert.equal(beforeIntegrity.tampered, 0);

    const sub = DB.submitReport(
        'ravi_steel_uid',
        'Test Green Rod',
        'Steel Manufacturing',
        '2026-Q4',
        [{ fuel_type: 'electricity', quantity: 200 }],
        1000
    );
    assert.equal(sub.success, true);
    assert.equal(sub.score, 'A+');
    assert.ok(sub.coinsEarned >= 350); // On-time (50) + Grade A+ (300)

    const afterIntegrity = DB.verifyAuditIntegrity();
    assert.ok(afterIntegrity.verified >= 1);
    assert.equal(afterIntegrity.tampered, 0);

    // Simulate tampering on the latest audit entry and verify detection
    const logs = DB.getAuditLogs();
    const originalDetail = logs[0].detail;
    logs[0].detail = 'TAMPERED_DATA';
    DB.saveAuditLogs(logs);
    const tamperedCheck = DB.verifyAuditIntegrity();
    assert.equal(tamperedCheck.tampered, 1);

    // Restore clean log state
    logs[0].detail = originalDetail;
    DB.saveAuditLogs(logs);
});
