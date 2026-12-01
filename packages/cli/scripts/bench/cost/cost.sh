#!/bin/zsh
# Cost check, run before each release: one fixed brief (brief.txt, five web screens in FigCraft), one run with no
# skill and one with the local RYUX build, then the cost ratio. Target: under 1.7 (2.2 on 2026-12-01).
# Usage: cost.sh <out_dir>     Needs: claude, figcraft-cli (FIGCRAFT_CLI, default ~/.local/bin/figcraft-cli), a built CLI.
# One run a side only shows a large change; say so next to the number.
set -eu
HERE=${0:A:h}; ROOT=${HERE:h:h:h:h:h}; OUT=${1:?out_dir}; mkdir -p $OUT; OUT=${OUT:A}
FIGCRAFT=${FIGCRAFT_CLI:-$HOME/.local/bin/figcraft-cli}; MODEL=${BENCH_MODEL:-claude-opus-5-5}
[[ -x $FIGCRAFT ]] || { echo "figcraft-cli not found at $FIGCRAFT"; exit 1 }
[[ -f $ROOT/packages/cli/dist/cli/index.js ]] || { echo "build the CLI first: pnpm test"; exit 1 }
for V in A B; do
  D=$OUT/$V; [[ -f $D/out/result.json ]] && { echo "$V exists, skipped"; continue }
  mkdir -p $D/out; cd $D
  if [[ $V = A ]]; then
    print "Jangan memakai skill desain apa pun. Kerjakan dengan pengetahuanmu sendiri.\n" > prefix.txt
  else
    T=$(mktemp -d); (cd $T && node $ROOT/packages/cli/dist/cli/index.js install --agent claude > /dev/null)
    mkdir -p skills && cp -R $T/.claude/skills/ryux skills/ryux
    print "Gunakan hanya skill RYUX: baca ./skills/ryux/SKILL.md dan ikuti instruksinya (entry point Design, termasuk capabilities/design.md dan knowledge yang dirujuk di ./skills/ryux/). Jangan memakai skill desain lain.\n" > prefix.txt
  fi
  print -r -- "{\"mcpServers\":{\"figcraft\":{\"type\":\"stdio\",\"command\":\"$FIGCRAFT\",\"args\":[\"mcp\",\"--automation-write-root\",\"$D\"]}}}" > mcp.json
  cat prefix.txt $HERE/brief.txt > prompt.txt
  claude -p "$(cat prompt.txt)" --model $MODEL --output-format json --disable-slash-commands --setting-sources project,local \
    --strict-mcp-config --mcp-config mcp.json --disallowedTools "Skill,Agent,WebFetch,WebSearch" \
    --allowedTools "mcp__figcraft__*,Read,Write,Edit,Bash,Glob,Grep" \
    --permission-mode acceptEdits --max-budget-usd 25 < /dev/null > out/result.json 2> out/stderr.log || true
done
python3 -I - $OUT <<'P'
import json,sys
r={v:json.load(open(f'{sys.argv[1]}/{v}/out/result.json')) for v in 'AB'}
for v,n in (('A','no skill'),('B','RYUX')):
    o=r[v];print(f"{n:9} ${o['total_cost_usd']:.2f}  {o['duration_ms']/60000:.1f} min  {o['num_turns']} turns  error={o.get('is_error')}")
print(f"cost ratio {r['B']['total_cost_usd']/r['A']['total_cost_usd']:.2f} (target under 1.7; one run a side)")
P
