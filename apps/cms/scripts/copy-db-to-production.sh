#!/usr/bin/env bash
# Copies the local CMS database (the Docker Postgres) into the production database: every
# table, the content, and the admin users. Run it once, before the first production start.
#
# Usage (from apps/cms, with the local Postgres container running):
#   TARGET_DATABASE_URL='postgresql://…' bash scripts/copy-db-to-production.sh
#
# Use the production database's DIRECT (unpooled) connection string here. On Neon that is
# DATABASE_URL_UNPOOLED; the pooled DATABASE_URL is for the running app.
#
# The target must be empty: this script refuses to run if it already has a `media` table,
# so it can never overwrite production content by accident.
set -euo pipefail

CONTAINER="${CONTAINER:-cms-postgres-1}"
LOCAL_DB="${LOCAL_DB:-cms}"
LOCAL_USER="${LOCAL_USER:-postgres}"

if [[ -z "${TARGET_DATABASE_URL:-}" ]]; then
  echo "Set TARGET_DATABASE_URL to the production database's direct connection string." >&2
  exit 1
fi
case "$TARGET_DATABASE_URL" in
  *localhost*|*127.0.0.1*) echo "TARGET_DATABASE_URL points at this machine; use the production URL." >&2; exit 1 ;;
esac

# psql runs inside the Postgres container, so nothing needs installing on this Mac.
psql_target() { docker exec -i "$CONTAINER" psql "$TARGET_DATABASE_URL" -v ON_ERROR_STOP=1 "$@"; }

echo "Checking the target is empty…"
existing=$(psql_target -At -c "select count(*) from information_schema.tables where table_schema = 'public' and table_name = 'media'")
if [[ "$existing" != "0" ]]; then
  echo "The target already has a media table. Stopping so nothing is overwritten." >&2
  exit 1
fi

echo "Copying $LOCAL_DB from $CONTAINER to the production database…"
docker exec "$CONTAINER" pg_dump -U "$LOCAL_USER" -d "$LOCAL_DB" --no-owner --no-acl \
  | psql_target -q

echo "Done. Row counts in production:"
psql_target -At -c "select 'projects', count(*) from projects union all select 'media', count(*) from media union all select 'users', count(*) from users"
