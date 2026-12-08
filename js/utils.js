// EcoMark Shared Security, Performance & Accessibility Utilities
'use strict';

/**
 * Escape HTML special characters to prevent DOM-based XSS when rendering dynamic strings.
 * @param {string} unsafe
 * @returns {string}
 */
function escapeHtml(unsafe) {
    return String(unsafe == null ? '' : unsafe)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Debounce rapid UI events (e.g., search input) to minimize unnecessary DOM re-renders.
 * @param {Function} fn
 * @param {number} [delayMs=180]
 * @returns {Function}
 */
function debounce(fn, delayMs = 180) {
    let timerId = null;
    return function debounced(...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn.apply(this, args), delayMs);
    };
}

/**
 * Compute a deterministic FNV-1a 32-bit hex digest for tamper-evident audit entries.
 * @param {string} payload
 * @returns {string}
 */
function computeIntegrityHash(payload) {
    const str = String(payload || '');
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 0x01000193);
    }
    return 'fnv1a_' + (hash >>> 0).toString(16).padStart(8, '0');
}

if (typeof window !== 'undefined') {
    window.EcoUtils = { escapeHtml, debounce, computeIntegrityHash };
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { escapeHtml, debounce, computeIntegrityHash };
}
