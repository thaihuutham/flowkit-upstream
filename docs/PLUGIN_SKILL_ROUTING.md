# Plugin And Skill Routing Guide

Every AI agent must decide whether a plugin or skill applies before doing work. If there is even a small chance a skill applies, inspect or invoke that skill first, then follow it.

## Mandatory Skill Check

Before answering, editing files, running commands, debugging, planning, or asking clarifying questions:

1. Read the user request.
2. Check the available plugin/skill list in the current session.
3. If the user explicitly mentions a plugin or skill, use it.
4. If the task matches a skill description, use it.
5. Announce briefly which skill/plugin is being used and why.
6. If no skill applies, proceed normally and state no special plugin was needed only when useful.

Do not assume remembered skill contents are current. Re-read the relevant skill instructions when the task depends on them.

## Default Plugin Selection

| Task Type | Required / Preferred Plugin Or Skill |
|---|---|
| Any coding, refactor, review, repo update, or implementation task | `Andrej Karpathy Skills:karpathy-guidelines` |
| Any task with ambiguity, scope decisions, or tradeoffs | `Andrej Karpathy Skills:karpathy-guidelines` |
| Starting a Superpowers-enabled conversation or checking whether a workflow skill applies | `Superpowers:using-superpowers` |
| Feature design before implementation | `Superpowers:brainstorming`, then `Superpowers:writing-plans` |
| Implementing a written plan | `Superpowers:executing-plans` or `Superpowers:subagent-driven-development` |
| Bug, test failure, unexpected behavior, build failure, integration issue | `Superpowers:systematic-debugging` |
| New behavior with clear acceptance criteria | `Superpowers:test-driven-development` when practical |
| Finishing a branch before handoff | `Superpowers:verification-before-completion`, then `Superpowers:finishing-a-development-branch` |
| Need isolated parallel work without touching the main tree | `Superpowers:using-git-worktrees` |
| Code review request or review response | `Superpowers:requesting-code-review` or `Superpowers:receiving-code-review` |
| Creating or editing reusable skills | `Superpowers:writing-skills` |
| Flow Kit project/video generation commands | Matching local `/fk-*` skill in `skills/` |
| Flow Kit pipeline error, failed request, stuck processing, HTTP/API error, extension disconnected | `/fk-doctor` |

## How To Combine Plugins

Use process skills before execution skills:

1. `Superpowers:using-superpowers` to check workflow discipline when Superpowers is available.
2. `Andrej Karpathy Skills:karpathy-guidelines` for coding judgment: clarify assumptions, keep changes surgical, define verification.
3. A specific Superpowers workflow skill when applicable, such as debugging, TDD, planning, or verification.
4. A Flow Kit `/fk-*` skill when operating the Flow Kit API/video pipeline.

Example for a bug fix:

```text
Use Superpowers:using-superpowers → Andrej Karpathy Skills:karpathy-guidelines → Superpowers:systematic-debugging → implement minimal fix → Superpowers:verification-before-completion.
```

Example for a new Flow Kit video pipeline task:

```text
Use Andrej Karpathy Skills:karpathy-guidelines → matching /fk-* skill, such as /fk-research, /fk-create-project, /fk-gen-refs, /fk-gen-images, /fk-gen-videos, /fk-review-video.
```

## When Not To Use A Plugin

Do not force a plugin when the task clearly does not match any available skill, such as a short factual answer unrelated to this repo. However, if the user names a plugin, use it even if the task seems simple.

## Local Flow Kit Skill Rule

When the user writes `/fk-<name>` or asks for an equivalent Flow Kit operation, read `skills/fk-<name>.md` and follow it. The local Flow Kit skills override generic advice for Flow Kit API sequencing.

