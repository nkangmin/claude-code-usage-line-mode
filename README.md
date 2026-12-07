# claude-code-usage-line-mode

A status band for the Claude desktop app (Code tab). It draws one line above the prompt (illustrative layout):

```
Mode coding · Python     Session ▰▰▰▰▰▰▰▱▱▱ 72%  2h05m   Week ▰▰▱▱▱▱▱▱▱▱ 18%  3d4h
```

- Usage bars for the 5-hour and weekly limits, with time to reset (warn at 70%, critical at 90%).
- The current mode, read from `~/.claude/mode` (line 1 = mode, line 2 = languages) when that file exists.
- When the account sends no rate-limit data, the band says `Usage n/a (no rate-limit data)` instead of showing nothing, so a missing bar is not mistaken for a mod that did not load.

Based on [usage-line](https://github.com/daboy-dev/claude-code-usage-line) by daboy-dev (MIT). Needs Claude Code v2.1.287 or later.

## Install

In the app, or in a shell:

```bash
claude plugin marketplace add nkangmin/claude-code-usage-line-mode
claude plugin install usage-line-mode@claude-code-usage-line-mode
```

This installs the band and the mode commands together. Because it contains a status-band mod, it cannot be listed in Anthropic's public directory by an organization that is not Verified, so it is installed from this marketplace.

Then start a new session. Check with `claude plugin list`.

## Mode commands

The same plugin adds `/usage-line-mode:document` and `/usage-line-mode:coding`. They read what is on, switch connectors and the local skills in `~/.claude/skills` and `skills-off` for the task, show the plugins you turn on or off yourself, and write `~/.claude/mode` (line 1 mode, line 2 languages), which the band displays. One install gives both.

The short names `/coding` and `/document` are created automatically at the first session after install (two small wrapper files in `~/.claude/commands`, written only if missing; they hand over to the plugin commands, so updates still reach them).

They were moved here from claude-code-starter-kit. claude.ai skills cannot be switched by any tool, so the commands leave them alone. Local skill changes apply from a new session.

## If no bar shows

1. `claude plugin list` must show `usage-line-mode`. If not, install again.
2. The band is drawn by the app, not by a plain terminal.
3. If you see `Usage n/a`, the mod works but your account or login sent no rate-limit figures.
4. If nothing at all shows, run `claude --debug` and look for lines that start with `usage-line-mode:`.

## Plain-terminal fallback

The band above is drawn by the Claude app. For a plain terminal there is a one-line status script, `fallback/playbook_statusline.py` (model, mode, context use, 5-hour and weekly limit use as text). Copy it somewhere and point `statusLine` in `~/.claude/settings.json` at it:

```json
{ "statusLine": { "type": "command", "command": "python3 /path/to/playbook_statusline.py" } }
```

It was moved here from claude-code-starter-kit, which no longer installs a status line.

## Test

```bash
node --experimental-strip-types --test usage-line-mode/hooks/format.test.mjs
python3 -m unittest discover -s fallback/tests
```
