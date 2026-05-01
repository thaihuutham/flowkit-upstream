# Mandatory Agent Bootstrap

This file is the first document every AI coding agent must read before changing this repository. It protects the upstream fork workflow and local production data.

## Required First Checks

Run these before any code, Git, setup, or Flow Kit workflow:

```bash
pwd
git status --short --branch
git remote -v
curl -s http://127.0.0.1:8100/health
```

Expected Git layout:

- Working copy: `/Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit`
- Archived old copy: `/Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit_outdate`
- `origin`: `https://github.com/thaihuutham/flowkit-upstream.git`
- `upstream`: `https://github.com/crisng95/flowkit.git`
- `upstream` push URL should stay disabled or unused.

If any of these are different, stop and report before making changes.

## Non-Negotiable Rules

1. Do not overwrite or delete `/Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit_outdate`.
2. Do not copy the old source tree over the new source tree.
3. Do not commit runtime data, secrets, generated media, databases, virtualenvs, or `node_modules`.
4. Do not run `git pull` without first confirming which remote and branch it will use.
5. Do not push to `upstream`; only fetch from it.
6. Do not edit generated `AGENTS.md` or `GEMINI.md` directly; update `setup.py` and regenerate them.
7. Do not create throwaway scripts for Flow API loops; use `/api/requests/batch`.
8. Do not make broad refactors while doing an upstream update or data migration.
9. Commit after finishing each task so the owner can track and roll back work easily.

## Required Reading Order

1. `AGENT_BOOTSTRAP.md` — this file.
2. `docs/PLUGIN_SKILL_ROUTING.md` — how to choose plugins and skills for each task.
3. `docs/UPSTREAM_UPDATE_WORKFLOW.md` — how to update from the original repo safely.
4. `docs/CUSTOMIZATION_POLICY.md` — where custom work and local data may live.
5. `CLAUDE.md` and generated `AGENTS.md` — Flow Kit operational rules.

## Safe Work Pattern

Use small, reviewable branches:

```bash
git switch main
git fetch upstream
git merge --ff-only upstream/main
git switch -c custom/<short-task-name>
```

If `--ff-only` fails, stop and read `docs/UPSTREAM_UPDATE_WORKFLOW.md`; do not force merge.

When the task is complete and verified, create a focused commit before starting the next task:

```bash
git status --short
git add <changed-files>
git commit -m "type: concise task summary"
```

Do not mix unrelated tasks in one commit.

## Data Migration Rule

When moving data from `Flowkit_outdate`, copy only runtime data such as `.omc/`, `.env*`, `*.db*`, `assets/`, and voice/media folders. Never copy old application source directories like `agent/`, `dashboard/`, `extension/`, `skills/`, or `scripts/` over the new clone.
