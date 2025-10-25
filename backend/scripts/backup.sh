#!/usr/bin/env bash
set -euo pipefail

# Usage: DB_HOST=... DB_USER=... DB_PASS=... DB_NAME=... ./scripts/backup.sh
BACKUP_DIR="${BACKUP_DIR:-storage/backups}"
TS=$(date +%Y%m%d_%H%M%S)
mkdir -p "$BACKUP_DIR/db" "$BACKUP_DIR/uploads"

# Database dump
mysqldump -h "${DB_HOST:-127.0.0.1}" -u "${DB_USER:-root}" -p"${DB_PASS:-}" "${DB_NAME:-e_menu}" > "$BACKUP_DIR/db/${DB_NAME:-e_menu}_$TS.sql"

# Uploads rsync
rsync -a --delete storage/uploads/ "$BACKUP_DIR/uploads/"

echo "Backup completed: $TS"
