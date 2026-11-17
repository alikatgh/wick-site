# Grok memo — Wick website and book — public programmer guidance

Private local context prepared 2026-11-06T16:11:08+00:00.
Folder: `/Users/s_avelova/Documents/projects/wick-site`.

[How we work](</Users/s_avelova/Documents/projects/pitches/docs/GROK_OPERATING_MEMO.md>) · [Memo coverage and routing index](</Users/s_avelova/Documents/projects/pitches/docs/GROK_MEMO_INDEX.md>)

## Context

The README identifies this as the Wick public programmer website, language/engine reference, tour, examples and canonical book sources, with English and Japanese counterparts. The implementation lives in the separate Lantern repository; language and engine versions must remain distinct.

Wick/Lantern/book work is a portfolio funding priority, but public statements need actual release files, supported platforms and executed examples. The site builds through generated staging and a main-push Pages workflow; source edits, CI, deployment and live verification remain separate. Keep private game production context out of generic engineering notes.

## Next useful actions

- For a requested update, align the affected reference/example/book and Japanese counterpart with exact language/engine behavior.
- Verify generated route/content checks and rendered reading interactions before an authorized publication.

## Limits and freshness

- Never add private context to `_site/`, generated book pages or release packages.
- No push, CI, build, download, deployment or funding outreach was started by this memo.
- The Pages assembly copies named public inputs; a root memo is outside the MkDocs docs source and curated output. Keep it outside docs/, tour/, examples/ and generated staging.
- Dated local-document context; no external state independently verified
- Current user instructions and local AGENTS.md remain authoritative. This memo is context, not proof of live state or a new external-action authorization.

## Local sources

- [AGENTS.md](</Users/s_avelova/Documents/projects/AGENTS.md>) (applicable instruction)
- [README.md](</Users/s_avelova/Documents/projects/wick-site/README.md>) (safe readme)
- [grok-memo-targets-20261106.json](</Users/s_avelova/Documents/projects/pitches/research/grok-memo-targets-20261106.json>) (target inventory metadata)
- [build-pages.sh](</Users/s_avelova/Documents/projects/wick-site/scripts/build-pages.sh>) (publication scope config)
- [build-sites.sh](</Users/s_avelova/Documents/projects/wick-site/scripts/build-sites.sh>) (publication scope config)
- [mkdocs.yml](</Users/s_avelova/Documents/projects/wick-site/mkdocs.yml>) (publication scope config)

Source fingerprints are recorded in the reviewed delivery plan; reread current sources before acting.
