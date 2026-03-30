#!/bin/zsh
set -euo pipefail

ENV_FILE="${HOME}/.config/xhs-mcp.env"

if [[ -z "${XHS_COOKIE:-}" && -f "${ENV_FILE}" ]]; then
  export XHS_COOKIE="$(grep ^XHS_COOKIE= "${ENV_FILE}" | head -n 1 | cut -d= -f2-)"
fi

needs_cookie=1
for arg in "$@"; do
  if [[ "${arg}" == "--help" || "${arg}" == "-h" ]]; then
    needs_cookie=0
    break
  fi
done

if [[ ${needs_cookie} -eq 1 && -z "${XHS_COOKIE:-}" ]]; then
  echo "Missing XHS_COOKIE. Add XHS_COOKIE=... to ${ENV_FILE} or export it before launch." >&2
  exit 1
fi

exec uvx --from jobson-xhs-mcp xhs-mcp "$@"
