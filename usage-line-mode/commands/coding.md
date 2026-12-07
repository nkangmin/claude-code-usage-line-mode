---
description: Show what to turn on and off for coding work
argument-hint: [task]
---
Tell me what to turn on and off for coding work, then start on the task, if any: $ARGUMENTS

Read the current state; change nothing yourself except connectors in step 3, local skill folders in step 3a and the mode file in step 6.

0. Delete `~/.claude/mode` (`rm -f`) so the status line shows no mode while things are being switched.
1. Read: `mcp__ccd_connectors__session_connectors_status` (connectors), `ListPlugins` (claude.ai plugins on the account), `ListSkills` (claude.ai skills), and `ls ~/.claude/skills ~/.claude/skills-off` (local skills). Load the tools with ToolSearch if they are deferred.
2. Compare with these lists and keep only what differs from the current state:
   - On: plugins superpowers, code-review, frontend-design, security-guidance, playwright, context7, claude-code-setup; local skills code-review, debug, refactor.
   - Off: connectors Claude Docs, Gmail, Google Drive, Notion; plugins Copyedit & Proofreading, Writing Skills; local skills doc-coauthoring, documentation-writer, technical-writing.
3. Connectors: switch them with `mcp__ccd_connectors__set_session_connector_enabled` (the user approves each call), then say the change applies when the turn ends.
3a. Local skills: switch them yourself, without asking. Judge each skill in `~/.claude/skills` and `~/.claude/skills-off` against the lists below and against what this task needs: move one that is not needed to `~/.claude/skills-off` and one that is needed to `~/.claude/skills` (`mv`; check the target is free, never overwrite). Say what moved in one line; it applies from the next session. claude.ai skills have no switch any tool can use: never claim to switch them.
3b. Language, before any recommendation or window: ask with `AskUserQuestion` (header "언어", `multiSelect: true`) which language this work uses. The options are exactly these three: C#, Python, Java. Do not add others. In step 4 also search for plugins and skills for the chosen languages (`SearchPlugins` / `SearchSkills` by language name, for example the language server plugin) and put those not yet enabled on the add card.
4. Everything else no tool can switch. Do not open a browser and do not write text lists.
   - To turn on (claude.ai plugins and skills that are not enabled yet): find them with `SearchPlugins` / `SearchSkills` (by name) and show the add card with `SuggestPluginInstall` / `SuggestSkills` (`trigger: "user_asked"`, short Korean descriptions); the user presses the add button. Leave out what `ListPlugins` / `ListSkills` already show as enabled. Suggest only plugins and skills whose `publisher.tier` is official or partner, never community ones.
   - Plugins are never turned off or on by this command (turning one off means signing in again to reuse it). Only skills are switched. Plugins listed Off are only reported as "left on"; never show a turn-off window.
   - If nothing differs, say so in one line instead.
5. Report in Korean, in four short lists: turned on, turned off (skills you moved yourself), recommended skills for this mode (taken from `ListSkills`, the local skills and the enabled plugins, naming the ones that fit the task), and what was left on (plugins, by design, and claude.ai skills, which no tool switches; `ListSkills` may not show their real state). Then always ask once with `AskUserQuestion`: "다 바꿨나요?" (options: "다 바꿨어요", "아직이에요"). On "아직이에요", wait for the user to say they are done, then ask again.
6. Only after the user answers "다 바꿨어요" (the mode stays unset until then): write the mode and the chosen languages (line 2, comma-separated, e.g. `Python, C#`) so the status line shows them: `printf 'coding\nPython, C#\n' > ~/.claude/mode`, and say so in one line.
7. Last, tell the user in Korean: the changes apply only in a new session, so start one. If this session holds unfinished work, tell them to type `/handoff` first (it writes `SESSION_NOTES.md`), then start the new session and say "SESSION_NOTES.md를 읽고 이어서 작업해줘". Do not run `/handoff` yourself.
Reply in Korean.
