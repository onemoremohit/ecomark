// EcoMark Carbon Engine & Security Smoke Tests
// Run with: node tests/smoke.test.js
'use strict';

const assert = require('assert');

// Minimal browser storage polyfill for Node.js test execution
const memStore = {};
global.localStorage = {
    getItem: (k) => (k in memStore ? memStore[k] : null),
    setItem: (k, v) => { memStore[k] = String(v); },
    removeItem: (k) => { delete memStore[k]; }
};
global.sessionStorage = {
    getItem: (k) => (k in memStore ? memStore['ss_' + k] : null),
    setItem: (k, v) => { memStore['ss_' + k] = String(v); },
    removeItem: (k) => { delete memStore['ss_' + k]; }
};

const { DB, EMISSION_FACTORS, COIN_TRIGGERS } = require('../js/db.js');

// 1. IPCC AR5 Factor Verification
assert.strictEqual(EMISSION_FACTORS.diesel, 2.68, 'Diesel factor must be 2.68 kg CO2e/L');
assert.strictEqual(EMISSION_FACTORS.electricity, 0.82, 'Electricity factor must be 0.82 kg CO2e/kWh');
assert.strictEqual(COIN_TRIGGERS.REGISTER, 100, 'Registration Eco-Coin reward must be 100');

// 2. README End-to-End Scenario Math Check (400L Diesel + 150 kWh Electricity / 1000 units = 1.1950 kg/unit -> Grade A)
const scenario1 = DB.calculateCarbon(
    [
        { fuel_type: 'diesel', quantity: 400 },
        { fuel_type: 'electricity', quantity: 150 }
    ],
    1000
);
assert.strictEqual(scenario1.totalCO2e, 1195.0, 'Total CO2e should equal 1195.0 kg');
assert.strictEqual(scenario1.co2ePerUnit, 1.195, 'CO2e per unit should equal 1.195 kg');
assert.strictEqual(scenario1.score, 'A', '1.195 kg/unit should earn Grade A');

// 3. Grade Boundary Checks (A+, B, C, D)
assert.strictEqual(DB.calculateCarbon([{ fuel_type: 'electricity', quantity: 50 }], 100).score, 'A+');
assert.strictEqual(DB.calculateCarbon([{ fuel_type: 'diesel', quantity: 100 }], 100).score, 'B');
assert.strictEqual(DB.calculateCarbon([{ fuel_type: 'diesel', quantity: 300 }], 100).score, 'C');
assert.strictEqual(DB.calculateCarbon([{ fuel_type: 'coal', quantity: 500 }], 100).score, 'D');

// 4. Edge-Case & Security Guards (zero batchSize, negative quantity, unknown fuel)
const edgeCase = DB.calculateCarbon(
    [
        { fuel_type: 'diesel', quantity: -50 },
        { fuel_type: 'unknown_fuel', quantity: 999 }
    ],
    0
);
assert.strictEqual(edgeCase.totalCO2e, 0, 'Negative/unknown inputs must safely clamp to 0');
assert.ok(Number.isFinite(edgeCase.co2ePerUnit), 'Zero batchSize must not produce Infinity or NaN');

console.log('All EcoMark smoke tests passed (4/4 suites).');
