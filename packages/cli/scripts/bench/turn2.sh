#!/bin/zsh
# Answer turn-1 questions from the fact sheet in the same session (same text for A and B).
# Also sends later turns (a feedback round): pass the output name as the third argument; the session
# continues from the most recent turn file.
#   turn2.sh <run_dir> <factsheet_file> [turn3]
set -e
DIR=$1; FACTS=${2:A}; NAME=${3:-turn2}
SID=$(python3 -I -c "import json,sys
for l in open(sys.argv[1]):
    try: o=json.loads(l)
    except: continue
    if o.get('session_id'): sid=o['session_id']
print(sid)" $(ls -t $DIR/turn*.jsonl | head -1))
cd $DIR
# Same isolation as run.sh; a folder with skills installed is a skill arm, anything else is A.
G=$HOME/.claude/skills; ASIDE=$(mktemp -d)/skills
restore() { [[ -e $G ]] && mv $G $ASIDE.recreated; mv $ASIDE $G; }
if [[ -d $G ]]; then mv $G $ASIDE; trap restore EXIT; trap "exit 1" INT TERM HUP; fi
# Same default as run.sh: every plugin enabled in the user's settings is turned off.
DEFAULT_SETTINGS=$(python3 -I -c "
import json, pathlib
p = pathlib.Path.home() / '.claude/settings.json'
on = json.loads(p.read_text()).get('enabledPlugins', {}) if p.exists() else {}
off = {k: False for k in on} | {'design@synced': False, 'product-management@synced': False}
print(json.dumps({'enabledPlugins': off, 'permissions': {'deny': ['Skill(design)', 'Skill(design-sync)']}}))")
FLAGS=(--model ${BENCH_MODEL:-claude-opus-5-5} --permission-mode auto
  --settings ${BENCH_SETTINGS:-$DEFAULT_SETTINGS}
  --output-format stream-json --verbose)
# BENCH_CONNECTORS=1 keeps the claude.ai connectors (for a design-tool benchmark); deny the ones not
# under test in BENCH_SETTINGS. Default: no MCP servers at all.
[[ -n $BENCH_CONNECTORS ]] || FLAGS+=(--strict-mcp-config)
[[ -d .claude/skills ]] || FLAGS+=(--disable-slash-commands)
[[ -n $BENCH_MAX_BUDGET ]] && FLAGS+=(--max-budget-usd $BENCH_MAX_BUDGET)
claude -p --resume "$SID" "$(cat $FACTS)" $FLAGS < /dev/null > $NAME.jsonl 2> $NAME.err
