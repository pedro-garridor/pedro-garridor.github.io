#!/usr/bin/env bash
if grep -rniF \
  -e "'...'" -e '"..."' \
  -e 'your-user' -e 'tu-usuario' \
  -e 'your text' -e 'your sentence here' \
  -e 'lorem' -e 'placeholder data' \
  -e 'href: "#"' -e 'href="#"' \
  src/ astro.config.mjs; then
  echo "Unfilled placeholders found" >&2
  exit 1
fi
echo "No placeholders"
