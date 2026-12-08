'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function listActiveHtmlFiles() {
    const dirs = ['', 'company', 'consumer', 'admin'];
    const files = [];
    for (const dir of dirs) {
        const fullDir = path.join(ROOT, dir);
        for (const entry of fs.readdirSync(fullDir)) {
            if (entry.endsWith('.html')) {
                files.push(path.join(dir, entry));
            }
        }
    }
    return files.sort();
}

test('All active HTML pages pass encoding, security, and accessibility checks', () => {
    const htmlFiles = listActiveHtmlFiles();
    assert.ok(htmlFiles.length >= 15, `Expected at least 15 active HTML files, found ${htmlFiles.length}`);

    for (const relPath of htmlFiles) {
        const fullPath = path.join(ROOT, relPath);
        const raw = fs.readFileSync(fullPath);

        // No stray UTF-16 BOM
        assert.equal(raw[0] === 0xff && raw[1] === 0xfe, false, `${relPath} must not have UTF-16 BOM`);

        const html = raw.toString('utf8');
        assert.match(html, /<html[^>]*\slang="en"/i, `${relPath} must declare lang="en"`);
        assert.match(html, /<title>[^<]+<\/title>/i, `${relPath} must have a non-empty <title>`);
        assert.match(html, /name="referrer"\s+content="strict-origin-when-cross-origin"/i, `${relPath} must set strict referrer policy`);
        assert.match(html, /http-equiv="X-Content-Type-Options"\s+content="nosniff"/i, `${relPath} must set nosniff meta`);
        assert.match(html, /<main[^>]*role="main"/i, `${relPath} must have a main landmark`);
        assert.equal(/\beval\s*\(|document\.write\s*\(/i.test(html), false, `${relPath} must not use eval() or document.write()`);

        const blankLinks = html.match(/<a\b[^>]*target="_blank"[^>]*>/gi) || [];
        for (const tag of blankLinks) {
            assert.match(tag, /rel="[^"]*noopener[^"]*"/i, `${relPath} target="_blank" link missing rel="noopener": ${tag}`);
        }
    }
});

test('Repository working tree size is strictly under 10 MB hackathon limit', () => {
    let totalBytes = 0;
    function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            if (entry.name === '.git' || entry.name === '.firebase') continue;
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) walk(full);
            else totalBytes += fs.statSync(full).size;
        }
    }
    walk(ROOT);
    const sizeMb = totalBytes / (1024 * 1024);
    assert.ok(sizeMb < 10, `Repository size ${sizeMb.toFixed(2)} MB exceeds 10 MB limit`);
});
