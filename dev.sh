#!/usr/bin/env bash
set -e
# Start PHP dev server if available
if command -v php >/dev/null 2>&1; then
  (cd backend && php -S 0.0.0.0:8080 -t public) &
else
  echo 'PHP is not installed in this environment. Please run backend separately.'
fi
pnpm dev
