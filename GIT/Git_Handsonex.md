# Git Hands-On Exercises (HOL 1 to 5)

> Owner: Shubham Kumar  
> Module: Git & Version Control | Cognizant Deepskilling

---

## HOL 1: Environment Setup and Initial Repository

Configured global Git identity and default editor, then initialized a local repository.

```bash
git config --global user.name "Shubham Kumar"
git config --global user.email "<email>"
git config --global core.editor "notepad++"

mkdir GitDemo && cd GitDemo
git init
echo "Welcome" > welcome.txt
git add welcome.txt
git commit -m "Initial commit: add welcome.txt"
```

---

## HOL 2: Git Ignore

Configured `.gitignore` to exclude all `.log` files and the `/log` folder from being tracked.

```bash
# .gitignore
*.log
/log
```

```bash
git add .gitignore
git commit -m "Add .gitignore to exclude logs"
```

---

## HOL 3: Branching and Merging

Created a feature branch, made changes, merged back into `master`, and cleaned up.

```bash
git checkout -b GitNewBranch

# make changes, then:
git add .
git commit -m "Changes on GitNewBranch"

git checkout master
git merge GitNewBranch
git branch -d GitNewBranch
```

---

## HOL 4: Conflict Resolution

Simulated a merge conflict in `hello.xml` between `master` and `GitWork`, then resolved it manually using a 3-way merge.

```bash
git checkout -b GitWork
# edit hello.xml on GitWork
git commit -am "GitWork: update hello.xml"

git checkout master
# edit same lines in hello.xml on master
git commit -am "Master: update hello.xml"

git merge GitWork
# conflict in hello.xml — resolve manually, then:
git add hello.xml
git commit -m "Resolve merge conflict in hello.xml"
```

---

## HOL 5: Remote Repository Synchronization

Verified local status, pulled latest changes from the remote `master` branch, and pushed local commits.

```bash
git status
git pull origin master
git push origin master
```

---

## Summary

| HOL | Topic                        | Key Commands                          |
|-----|------------------------------|---------------------------------------|
| 1   | Setup & Init                 | `git config`, `git init`, `git commit`|
| 2   | Git Ignore                   | `.gitignore`                          |
| 3   | Branching & Merging          | `git checkout -b`, `git merge`        |
| 4   | Conflict Resolution          | 3-way merge, manual conflict fix      |
| 5   | Remote Sync                  | `git pull`, `git push`                |
