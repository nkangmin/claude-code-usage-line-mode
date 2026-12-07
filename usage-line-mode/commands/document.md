---
description: Show what to turn on and off for document work
argument-hint: [task]
---
Tell me what to turn on and off for document work, then start on the task, if any: $ARGUMENTS

Read the current state; change nothing yourself except connectors in step 3, local skill folders in step 3a and the mode file in step 6.

0. Delete `~/.claude/mode` (`rm -f`) so the status line shows no mode while things are being switched.
1. Read everything first, nothing from memory: `mcp__ccd_connectors__session_connectors_status` (connectors), `ListPlugins` (claude.ai plugins), `ListSkills` (claude.ai skills), and the local skills with their descriptions: `for d in ~/.claude/skills/*/ ~/.claude/skills-off/*/; do echo "$d"; sed -n '1,8p' "$d/SKILL.md"; done` (use `/Users/...` real paths if `~` fails), plus the skills of installed plugins: `find ~/.claude/plugins -name SKILL.md -path '*skills*' -not -path '*/marketplaces/*'`, and `claude plugin list`. Load the tools with ToolSearch if they are deferred. Do not go on to step 2 until every one of these was read; if one fails, say which.
2. Decide from what you read, not from a fixed list (the account and the computer may be new): pick what fits document work to turn on and what does not to turn off, among connectors, local skills, and the skills of enabled plugins and claude.ai. Keep only what differs from the current state.
3. Connectors: switch them with `mcp__ccd_connectors__set_session_connector_enabled` (the user approves each call), then say the change applies when the turn ends.
3a. Local skills: switch them yourself, without asking, and decide for every skill you read, one by one. Keep only what this document work needs plus general helpers (`handoff`, `find-skills`, `team`, `kit-init`); move every other skill that is not about document work to `~/.claude/skills-off`, and move a needed one from `skills-off` back to `~/.claude/skills` (`mv`; check the target is free, never overwrite). Do not be cautious: when a skill does not serve this mode, turn it off. Say each moved skill by name and the one-line reason; it applies from the next session. Skills of installed plugins and claude.ai skills have no switch any tool can use: never move plugin files and never claim to switch them; only list the ones that do not fit as "left on".
4. Everything else no tool can switch. Do not open a browser and do not write text lists.
   - To turn on (claude.ai plugins and skills that are not enabled yet): find them with `SearchPlugins` / `SearchSkills` (by name) and show the add card with `SuggestPluginInstall` / `SuggestSkills` (`trigger: "user_asked"`, short Korean descriptions); the user presses the add button. Leave out what `ListPlugins` / `ListSkills` already show as enabled. Suggest only plugins and skills whose `publisher.tier` is official or partner, never community ones.
   - Plugins are never turned off or on by this command (turning one off means signing in again to reuse it). Only skills are switched. Plugins listed Off are only reported as "left on"; never show a turn-off window.
   - If nothing differs, say so in one line instead.
5. Report in Korean, in four short lists: turned on, turned off (skills you moved yourself), recommended skills for this mode (taken from `ListSkills`, the local skills and the enabled plugins, naming the ones that fit the task), and what was left on (plugins, by design, and claude.ai skills, which no tool switches; `ListSkills` may not show their real state). Then always ask once with `AskUserQuestion`: "다 바꿨나요?" (options: "다 바꿨어요", "아직이에요"). On "아직이에요", wait for the user to say they are done, then ask again.
6. Only after the user answers "다 바꿨어요" (the mode stays unset until then): write the mode so the status line shows it: `printf 'document\n' > ~/.claude/mode`, and say so in one line.
7. Last, tell the user in Korean: the changes apply only in a new session, so start one. If this session holds unfinished work, tell them to type `/handoff` first (it writes `SESSION_NOTES.md`), then start the new session and say "SESSION_NOTES.md를 읽고 이어서 작업해줘". Do not run `/handoff` yourself.
Reply in Korean.
