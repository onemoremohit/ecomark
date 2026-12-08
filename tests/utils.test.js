'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { escapeHtml, debounce, computeIntegrityHash } = require('../js/utils.js');

test('escapeHtml neutralizes XSS payloads and handles nullish inputs', () => {
    assert.equal(escapeHtml('<script>alert("xss")</script>'), '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
    assert.equal(escapeHtml("O'Reilly & Co"), 'O&#39;Reilly &amp; Co');
    assert.equal(escapeHtml(null), '');
    assert.equal(escapeHtml(undefined), '');
});

test('debounce coalesces rapid invocations into a single trailing call', async () => {
    let calls = 0;
    let lastArg = null;
    const fn = debounce((val) => {
        calls++;
        lastArg = val;
    }, 30);

    fn('a');
    fn('ab');
    fn('abc');
    assert.equal(calls, 0);

    await new Promise((resolve) => setTimeout(resolve, 60));
    assert.equal(calls, 1);
    assert.equal(lastArg, 'abc');
});

test('computeIntegrityHash is deterministic and sensitive to payload changes', () => {
    const h1 = computeIntegrityHash('report_submitted|ravi_steel_uid|rep_1');
    const h2 = computeIntegrityHash('report_submitted|ravi_steel_uid|rep_1');
    const h3 = computeIntegrityHash('report_submitted|ravi_steel_uid|rep_2');
    assert.equal(h1, h2);
    assert.notEqual(h1, h3);
    assert.match(h1, /^fnv1a_[0-9a-f]{8}$/);
});
