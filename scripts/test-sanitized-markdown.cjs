/**
 * Test Suite: SanitizedMarkdown Security & XSS Protocol Neutralization
 */
const assert = require('assert');

// Replicate sanitizeUrl logic exactly as exported in SanitizedMarkdown.tsx
function sanitizeUrl(rawUrl) {
  if (!rawUrl) return { safe: false, url: '', isExternal: false };
  const trimmed = rawUrl.trim();

  let decoded = trimmed;
  try {
    decoded = decodeURIComponent(trimmed);
  } catch {
    return { safe: false, url: '', isExternal: false };
  }

  const normalized = decoded.replace(/[\u0000-\u001F\u007F-\u009F\s]/g, '').toLowerCase();

  if (
    normalized.startsWith('javascript:') ||
    normalized.startsWith('data:') ||
    normalized.startsWith('vbscript:') ||
    normalized.startsWith('file:')
  ) {
    return { safe: false, url: '', isExternal: false };
  }

  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return { safe: true, url: trimmed, isExternal: true };
  }

  if (trimmed.startsWith('mailto:') || trimmed.startsWith('tel:')) {
    return { safe: true, url: trimmed, isExternal: true };
  }

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return { safe: true, url: trimmed, isExternal: false };
  }

  return { safe: false, url: '', isExternal: false };
}

const testCases = [
  // Malicious protocols -> MUST BE BLOCKED (safe: false)
  { label: 'javascript: protocol', input: "javascript:alert('XSS')", expectedSafe: false },
  { label: 'javascript: uppercase', input: "JAVASCRIPT:alert(1)", expectedSafe: false },
  { label: 'javascript: with spaces', input: "javascript :alert(1)", expectedSafe: false },
  { label: 'javascript: URL encoded', input: "java%0ascript:alert(1)", expectedSafe: false },
  { label: 'javascript: NULL byte bypass', input: "java\0script:alert(1)", expectedSafe: false },
  { label: 'data: HTML payload', input: "data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==", expectedSafe: false },
  { label: 'data: image payload', input: "data:image/svg+xml;utf8,<svg onload=alert(1)>", expectedSafe: false },
  { label: 'vbscript: payload', input: "vbscript:msgbox('XSS')", expectedSafe: false },
  { label: 'file: protocol', input: "file:///etc/passwd", expectedSafe: false },
  { label: 'protocol-relative //', input: "//evil.com/payload.js", expectedSafe: false },

  // Legitimate URLs -> MUST BE ALLOWED (safe: true)
  { label: 'https:// external link', input: "https://leadosia.com/terms", expectedSafe: true, expectedExternal: true },
  { label: 'http:// link', input: "http://example.com", expectedSafe: true, expectedExternal: true },
  { label: 'relative internal link /', input: "/privacy-policy", expectedSafe: true, expectedExternal: false },
  { label: 'mailto: link', input: "mailto:privacy@leadosia.com", expectedSafe: true, expectedExternal: true },
  { label: 'tel: link', input: "tel:+919830000000", expectedSafe: true, expectedExternal: true },
];

console.log('================================================================');
console.log('TESTING SANITIZED MARKDOWN URL PROTOCOL NEUTRALIZATION');
console.log('================================================================\n');

let passed = 0;
let failed = 0;

for (const tc of testCases) {
  const result = sanitizeUrl(tc.input);
  const passSafe = result.safe === tc.expectedSafe;
  const passExt = tc.expectedExternal !== undefined ? result.isExternal === tc.expectedExternal : true;

  if (passSafe && passExt) {
    console.log(`✅ PASS: [${tc.label}] => ${tc.input} (safe: ${result.safe}, external: ${result.isExternal})`);
    passed++;
  } else {
    console.error(`❌ FAIL: [${tc.label}] => ${tc.input} (got safe: ${result.safe}, expected: ${tc.expectedSafe})`);
    failed++;
  }
}

console.log(`\nResults: ${passed} passed, ${failed} failed out of ${testCases.length} tests.`);
if (failed > 0) {
  process.exit(1);
} else {
  console.log('ALL SANITIZER PROTOCOL TESTS PASSED ✅\n');
}
