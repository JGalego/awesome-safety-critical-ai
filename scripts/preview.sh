#!/usr/bin/env bash
# Serve the site locally at http://127.0.0.1:4000 with the same Jekyll setup
# as GitHub Pages. The Gemfile and the gems live in ~/.cache, not in the repo,
# and are installed on the first run. Extra arguments go to `jekyll serve`.
set -euo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cache="${XDG_CACHE_HOME:-$HOME/.cache}/awesome-safety-critical-ai-preview"
mkdir -p "$cache"

if [ ! -f "$cache/Gemfile" ]; then
  cat > "$cache/Gemfile" <<'GEMFILE'
source "https://rubygems.org"
gem "github-pages", group: :jekyll_plugins
gem "webrick"
GEMFILE
fi

export BUNDLE_GEMFILE="$cache/Gemfile" BUNDLE_PATH="$cache/gems"
bundle check >/dev/null 2>&1 || bundle install

# The Pages workflow builds these before Jekyll runs. They are not committed.
python3 "$repo/scripts/llms_txt.py" --index "$repo/llms.txt" --full "$repo/llms-full.txt"

exec bundle exec jekyll serve \
  --source "$repo" --destination "$cache/_site" \
  --host 127.0.0.1 --port 4000 --open-url "$@"
