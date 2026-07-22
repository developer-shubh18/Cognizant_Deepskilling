#!/bin/bash
# =============================================================
#  Git Hands-On Labs (HOL 1 to 5)
#  Owner  : Shubham Kumar
#  Module : Git & Version Control | Cognizant Deepskilling
#  Repo   : https://github.com/developer-shubh18
# =============================================================

# ─────────────────────────────────────────────
#  HOL 1: Environment Setup & Initial Repository
# ─────────────────────────────────────────────
git config --global user.name "Shubham Kumar"
git config --global user.email "<email>"
git config --global core.editor "notepad++ -multiInst -nosession"

git init GitDemo
cd GitDemo

echo "Welcome to Git repository" > welcome.txt
git add welcome.txt
git commit -m "Initial commit: add welcome.txt"

# ─────────────────────────────────────────────
#  HOL 2: Git Ignore
# ─────────────────────────────────────────────
echo "*.log"  >> .gitignore
echo "/log"   >> .gitignore

git add .gitignore
git commit -m "Add .gitignore: exclude *.log and /log directory"

# ─────────────────────────────────────────────
#  HOL 3: Branching & Merging
# ─────────────────────────────────────────────
git checkout -b GitNewBranch

echo "Feature details" > feature.txt
git add feature.txt
git commit -m "Add feature.txt on GitNewBranch"

git checkout master
git merge GitNewBranch
git branch -d GitNewBranch

# ─────────────────────────────────────────────
#  HOL 4: Conflict Resolution (3-way merge)
# ─────────────────────────────────────────────

# Set up hello.xml on master
echo "<root><message>Master Content</message></root>" > hello.xml
git add hello.xml
git commit -m "Add hello.xml on master"

# Create conflicting change on GitWork
git checkout -b GitWork
echo "<root><message>Branch Content</message></root>" > hello.xml
git add hello.xml
git commit -m "Update hello.xml on GitWork"

# Create conflicting change back on master
git checkout master
echo "<root><message>Updated Master Content</message></root>" > hello.xml
git add hello.xml
git commit -m "Update hello.xml on master to create conflict"

# Merge and resolve conflict
git merge GitWork
echo "<root><message>Resolved Content</message></root>" > hello.xml
git add hello.xml
git commit -m "Resolve merge conflict in hello.xml"
git branch -d GitWork

# ─────────────────────────────────────────────
#  HOL 5: Remote Repository Synchronization
# ─────────────────────────────────────────────
git remote add origin https://github.com/developer-shubh18/GitDemo.git

git status
git pull origin master --allow-unrelated-histories
git push origin master
