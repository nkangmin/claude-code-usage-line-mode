---
description: Create the short commands /coding and /document (run once per computer)
---
Create two small files so that `/coding` and `/document` work without the plugin prefix. They only hand over to this plugin's commands, so plugin updates reach them.

1. Write `~/.claude/commands/coding.md` with exactly:

```
---
description: Show what to turn on and off for coding work
argument-hint: [task]
---
Use the Skill tool to run `usage-line-mode:coding` with args "$ARGUMENTS", then follow its instructions exactly.
```

2. Write `~/.claude/commands/document.md` with exactly:

```
---
description: Show what to turn on and off for document work
argument-hint: [task]
---
Use the Skill tool to run `usage-line-mode:document` with args "$ARGUMENTS", then follow its instructions exactly.
```

3. Before writing, look at each target. If it already exists and is not one of these two wrappers, show the user its first lines and ask before overwriting. Do not touch anything else.
4. Tell the user in Korean: `/coding` and `/document` work from the next session, and that it was needed once per computer.
Reply in Korean.
