# Customization And Local Data Policy

This repository is a clean fork of upstream Flow Kit. Custom work must be structured so future upstream updates remain easy.

## Where Custom Work Goes

Use branches for source changes:

- `custom/<feature>` for local features.
- `fix/<bug>` for bug fixes intended for upstream contribution.
- `experiment/<idea>` for disposable experiments.

Keep `main` clean and close to `upstream/main`.

## Prefer Extension Points

Prefer these patterns before editing core upstream files:

- Environment variables in `.env` or `.env.local`.
- Runtime project data in `.omc/`.
- Local media/assets in ignored folders.
- Small wrapper scripts kept outside tracked upstream paths when possible.
- New isolated modules over large edits to existing modules.

If a core file must change, keep the commit small and explain why in the commit message.

## Local Data That Must Not Be Committed

These are runtime/user data and should stay untracked:

- `.env`, `.env.*`
- `.omc/`
- `.claude/` unless intentionally generated and reviewed
- `*.db`, `*.db-shm`, `*.db-wal`, `*.db-journal`
- `venv/`
- `dashboard/node_modules/`
- generated images, videos, audio, exports, and YouTube output
- private voice samples and channel assets

Before committing, always run:

```bash
git status --short --ignored
```

If private/runtime files appear as tracked or untracked, stop and update ignore/exclude rules before committing.

## Migrating From `Flowkit_outdate`

Safe examples:

```bash
rsync -a /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit_outdate/.omc /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit/ 2>/dev/null
rsync -a /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit_outdate/*.db* /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit/ 2>/dev/null
rsync -a /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit_outdate/assets /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit/ 2>/dev/null
```

Unsafe examples:

```bash
rsync -a /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit_outdate/agent /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit/
rsync -a /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit_outdate/dashboard /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit/
rsync -a /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit_outdate/skills /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit/
```

## Commit Hygiene

Each commit should do one thing:

- upstream sync
- local feature
- data migration tooling
- documentation update
- bug fix

Do not mix upstream updates with custom feature changes in the same commit.

Agents must commit after completing each discrete task unless the owner explicitly asks not to commit. Before committing, verify `git status --short`, stage only intentional files, and use a concise message that describes the completed task.
