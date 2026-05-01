# Upstream Update Workflow

Use this process to update the local fork from the original Flow Kit repository without damaging local customizations or runtime data.

## Repository Roles

- `upstream`: original source, `https://github.com/crisng95/flowkit.git`
- `origin`: personal fork, `https://github.com/thaihuutham/flowkit-upstream.git`
- `main`: should track upstream as closely as possible.
- `custom/*`: local customization branches.

## Before Updating

Verify the current state:

```bash
cd /Volumes/MR_TAOTHAM/NEXTCLOUD/Flowkit
git status --short --branch
git remote -v
```

The working tree must be clean before updating `main`. If not clean, either commit the work on a `custom/*` branch or stash it intentionally.

Create a lightweight backup branch before risky updates:

```bash
git branch backup/before-upstream-$(date +%Y%m%d-%H%M%S)
```

## Fast-Forward Update

Preferred update path:

```bash
git switch main
git fetch upstream --tags
git merge --ff-only upstream/main
git push origin main
```

This is safe because it only moves `main` forward when there are no local-only commits on `main`.

## If Fast-Forward Fails

Do not force push and do not reset immediately. Inspect first:

```bash
git log --oneline --decorate --graph --left-right main...upstream/main
git diff --stat main..upstream/main
```

Then choose one:

- If local commits on `main` are accidental custom work, move them to a `custom/*` branch and reset `main` only after confirming.
- If local commits should be kept, rebase a custom branch onto the updated `main`.
- If unsure, stop and ask the owner.

## Custom Branch Rebase

After updating `main`, update custom work:

```bash
git switch custom/<name>
git rebase main
```

Resolve conflicts only in files touched by the custom branch. Avoid opportunistic cleanup.

## Validation Checklist

After an update or rebase:

```bash
python -m pytest
cd dashboard && npm install && npm run build
```

If dependencies are not installed yet, create/install them explicitly rather than relying on old `venv/` or old `node_modules/` from `Flowkit_outdate`.

After validation, commit the completed update before starting another task:

```bash
git status --short
git add <intentional-files>
git commit -m "chore: sync upstream workflow changes"
```

## Never Do These

- Never run `git pull upstream main` without checking status first.
- Never copy `Flowkit_outdate/agent`, `Flowkit_outdate/dashboard`, `Flowkit_outdate/extension`, or `Flowkit_outdate/skills` into this repo.
- Never commit `.env`, `*.db*`, generated videos, generated images, `venv/`, or `dashboard/node_modules/`.
- Never push to `upstream`.
