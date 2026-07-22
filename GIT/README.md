# Git & Version Control

> Owner: Shubham Kumar
> Module: Git & Version Control | Cognizant Deepskilling

Hands-on Git exercises (HOL 1–5) with a full command reference script.

---

## Files

| File | Description |
|------|-------------|
| `Git_Handsonex.md` | Step-by-step HOL walkthroughs with commands and explanations |
| `Git-Commands.sh` | Executable shell script with all HOL commands in sequence |

---

## HOL Summary

| HOL | Topic | Key Commands |
|-----|-------|-------------|
| 1 | Setup & Initial Repository | `git config`, `git init`, `git commit` |
| 2 | .gitignore Configuration | `.gitignore`, `git add`, `git commit` |
| 3 | Branching & Merging | `git checkout -b`, `git merge`, `git branch -d` |
| 4 | Conflict Resolution (3-way merge) | `git merge`, manual conflict resolution |
| 5 | Remote Repository Synchronization | `git remote add`, `git pull`, `git push` |

---

## How to Run the Script

```bash
cd GIT
bash Git-Commands.sh
```

> Note: HOL 5 requires a valid remote repository URL. Update the `git remote add origin` line in `Git-Commands.sh` before running.

---

## Tech Stack

| Technology | Version |
|------------|---------|
| Git | 2.x+ |
| Bash | — |
