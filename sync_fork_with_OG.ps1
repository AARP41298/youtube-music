# sync_fork_with_OG.ps1
# Syncs this fork's copy of the original repo's default branch (main/master/...)
# on GitHub with the original repo,
# then fetches so your IDE sees the new commits.
# Copy this file into any fork's folder and run it. Needs: gh (logged in) and git.
# Usage:  .\sync_fork_with_OG.ps1          (normal sync)
#         .\sync_fork_with_OG.ps1 -Force   (overwrite the fork's branch to match the original)

param([switch]$Force)
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

# Work out "owner/repo" of this fork from the origin remote
$url = git remote get-url origin
if ($url -notmatch 'github\.com[:/](.+?)(\.git)?$') { throw "origin is not a GitHub repo: $url" }
$fork = $Matches[1]

$info = gh repo view $fork --json parent | ConvertFrom-Json
if (-not $info.parent) { throw "$fork is not a fork" }
$parent = "$($info.parent.owner.login)/$($info.parent.name)"

# Sync the ORIGINAL repo's default branch (e.g. master), not the fork's: the
# fork's default may be a personal branch (e.g. personal-build) that doesn't
# exist upstream, and -Force would overwrite it.
$branch = gh repo view $parent --json defaultBranchRef --jq .defaultBranchRef.name
if (-not $branch) { throw "Could not read the default branch of $parent" }

Write-Host "Syncing $fork ($branch) with $parent ..." -ForegroundColor Cyan
$syncArgs = @("repo", "sync", $fork, "--branch", $branch)
if ($Force) { $syncArgs += "--force" }
gh @syncArgs
if ($LASTEXITCODE -ne 0) { throw "Sync failed. If the fork branch has its own commits, re-run with -Force." }

git fetch origin --prune
Write-Host "Done. origin/$branch is now up to date with $parent." -ForegroundColor Green
