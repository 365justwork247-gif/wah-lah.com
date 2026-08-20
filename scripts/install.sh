#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

python3 -m venv .venv
. .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r backend/requirements.txt

if command -v yarn >/dev/null 2>&1; then
  yarn --cwd frontend install --frozen-lockfile
else
  npm --prefix frontend install
fi

printf 'Install complete. Copy .env.example to .env and set MONGODB_URI, JWT_SECRET, and admin credentials.\n'
