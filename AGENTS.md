# AGENTS.md

Personal study-notes repository (Chinese) on reverse engineering / white-hat security topics — **not a software project**. There is no build, test, lint, typecheck, or CI; do not look for manifests or run verification commands.

## Layout & note conventions
- All notes are flat `.txt` files at the repo root. Content is Markdown-ish (`#`/`##` headings, fenced code blocks) despite the `.txt` extension — follow this style.
- Two filename patterns:
  - `<topic> 入门到精通.txt` — tutorial / cheatsheet notes per topic (windows / android / web 逆向, 白帽).
  - `<topic> 问题.txt` — troubleshooting Q&A notes (adb, cmd, Git, 雷电模拟器/LDPlayer).
- New notes go in a new root-level `.txt` following the same patterns; write content in Chinese.
- Files are UTF-8 without BOM. Some older pasted error text inside notes is mojibake (e.g. in `Git 问题.txt`) — leave it as-is.
- `README.md` is a stub (title only). `js_reverse/` from git history held browser DevTools override/snippet scripts for web-RE practice; URL-encoded filenames there are normal.

## Git workflow
- Trunk-based: work happens directly on `main`, committed straight to `origin` (github.com/KanKanTAD/reverse_engineering_learning.git) with terse messages like `update`. No feature branches or PRs.
- Known environment quirk: `git push` over HTTPS may fail with `schannel ... CRYPT_E_NO_REVOCATION_CHECK`; the workaround is recorded in `Git 问题.txt`.
- The working tree often carries uncommitted edits/deletions; stage only what you changed.
