#!/bin/zsh
# Genera cada prompt de art/prompts con Codex (plan ChatGPT), 4 a la vez.
cd "$(dirname "$0")"
gen(){ n=$(basename "$1" .txt); [[ -f raw/$n.png ]] && return; codex exec -s workspace-write -C "$PWD/raw" --skip-git-repo-check < "$1" > "raw/$n.log" 2>&1; echo "$n: $([[ -f raw/$n.png ]] && echo ok || echo FALTA)"; }
export -f gen 2>/dev/null
for f in ${@:-prompts/*.txt}; do echo $f; done | xargs -P 4 -I{} zsh -c "$(typeset -f gen); gen {}"
