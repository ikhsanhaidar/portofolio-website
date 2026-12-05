#!/usr/bin/env bash
# Review focus: SITE_URL placeholder/tidak aman harus menggagalkan build dengan pesan validator, bukan diam-diam membuat sitemap.
set -u
status=0
for value in 'https://example.com' 'http://localhost:4321' 'https://invalid' 'https://127.0.0.1' 'https://portfolio-check.pages.dev/path'; do
  log=$(SITE_URL="$value" npx next build 2>&1); code=$?
  if [ $code -ne 0 ] && grep -q 'SITE_URL harus origin HTTPS' <<<"$log"; then echo "PASS rejects $value"; else echo "FAIL $value (exit $code)"; status=1; fi
done
exit $status
