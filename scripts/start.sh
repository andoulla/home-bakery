#!/bin/sh
set -e

if ! colima status >/dev/null 2>&1; then
  echo "==> starting colima..."
  colima start
fi

echo "==> starting postgres..."
docker compose up -d postgres

echo "==> starting backend + frontend..."
exec yarn dev
