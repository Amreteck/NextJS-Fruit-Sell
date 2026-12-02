---
name: branch
description: Switch this repository to a named git branch, safely handling uncommitted changes and creating or tracking the branch if needed. Use when the user types /branch, with or without a branch name.
argument-hint: "[branch-name]"
disable-model-invocation: true
---

# /branch: switch to a git branch

Requested branch: `$ARGUMENTS`

Switch the working tree to the requested branch without losing any work. This repo runs on Windows: use the PowerShell tool for git commands, and never put double quotes inside a `git commit -m` message (see CLAUDE.md, "Local machine notes").

## 1. Read the current state

Run these together:

```powershell
git branch --show-current
git status --porcelain
git fetch --prune origin
git branch --format="%(refname:short)"
git branch --remotes --format="%(refname:short)"
```

The first list is local branches; the second is remote branches (`origin/<name>`). Ignore the bare `origin` or `origin/HEAD` entry: it is only a pointer to the remote's default branch, not a branch. If `git fetch` fails (offline, no access), carry on with local information and say so.

## 2. No branch name given

If `$ARGUMENTS` is empty, list local branches (mark the current one) and remote-only branches, then ask the user which one to switch to with AskUserQuestion. Offer up to four of the most likely branches as options. Continue with their answer as the branch name.

## 3. Already on that branch

If the requested branch is the current branch, say so and stop. Change nothing.

## 4. Uncommitted changes

If `git status --porcelain` printed anything, show the user the changed files and ask with AskUserQuestion how to handle them before switching:

- **Stash them** (recommended): `git stash push --include-untracked -m "branch-skill: from <current-branch>"`. Tell the user the stash name and that `git stash pop` on the original branch brings the changes back.
- **Bring them along**: switch with the changes in place. If git refuses because of conflicts, stop, report the error, and ask again.
- **Commit them first**: only if the user chooses this. Ask for or propose a message, commit on the current branch, then switch.
- **Cancel**: stop and change nothing.

Never discard changes (`git checkout -- .`, `git reset --hard`, `git clean`, `git stash drop`) as part of this skill.

## 5. Switch

Work out where the branch exists, then use the matching command:

| Where the branch exists | Command |
| --- | --- |
| Local branch | `git switch <name>` |
| Only on `origin` | `git switch --track origin/<name>` |
| Nowhere | Ask the user whether to create it and from which base (offer the current branch and `main`). On yes: `git switch -c <name> <base>`. Never push it unless the user asks. |

Before creating a branch, validate the name with `git check-ref-format --branch <name>`. If it fails (for example, the name has a space), tell the user and suggest a valid name, such as spaces replaced with `-`. Don't create a branch under a name the user didn't confirm.

## 6. After switching

1. Run `git status -sb` and report the new branch, whether it is ahead of or behind `origin`, and any stash created in step 4.
2. Check whether `package.json` or `package-lock.json` differ between the old and new branch (`git diff --name-only <old> <new> -- package.json package-lock.json`). If they do, tell the user to run `npm install` and offer to run it.
3. If the dev server is running (the Next.js preview), mention that it will pick up the new branch's files automatically, but a restart may be needed if dependencies changed.

Keep the final report to a few lines: which branch you were on, which one you are on now, and what happened to any uncommitted changes.
