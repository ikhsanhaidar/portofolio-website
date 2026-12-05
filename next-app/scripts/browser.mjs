/** Opsi peluncuran browser untuk smoke test: CHROMIUM_PATH (sandbox) atau BROWSER_CHANNEL (default Chrome). */
export const launchOptions = process.env.CHROMIUM_PATH
  ? { executablePath: process.env.CHROMIUM_PATH, headless: true }
  : { channel: process.env.BROWSER_CHANNEL || 'chrome', headless: true };
