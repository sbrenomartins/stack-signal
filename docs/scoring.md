# Scoring Methodology

StackSignal calculates deterministic scores from public GitHub repository metadata. The scoring code is pure and lives in `src/features/scoring`.

## Overall Formula

```txt
overallScore = round(clamp(
  activityScore * 0.30 +
  maintenanceScore * 0.25 +
  communityScore * 0.20 +
  releaseScore * 0.15 +
  repositoryScore * 0.10,
  0,
  100
))
```

## Status Bands

- 90 to 100: Excellent
- 75 to 89: Healthy
- 60 to 74: Needs Attention
- 40 to 59: Risky
- 0 to 39: Inactive

## Subscores

Activity:

```txt
pushScore =
  45 when last push is within 7 days
  35 when last push is within 30 days
  20 when last push is within 90 days
  0 otherwise

commits30Score = min(commitsLast30Days, 20) * 1.5
commits90Score = min(commitsLast90Days, 60) * 0.4
activityScore = round(clamp(pushScore + commits30Score + commits90Score, 0, 100))
```

Maintenance:

```txt
issuePressure =
  30 when openIssues <= 10
  22 when openIssues <= 50
  12 when openIssues <= 200
  4 otherwise

prPressure =
  20 when openPullRequests <= 5
  14 when openPullRequests <= 25
  8 when openPullRequests <= 100
  2 otherwise

mergedPrScore = min(mergedPullRequestsLast30Days, 20) * 1.5
closedIssueScore = min(closedIssuesLast30Days, 20)
maintenanceScore = round(clamp(issuePressure + prPressure + mergedPrScore + closedIssueScore, 0, 100))
```

Community:

```txt
starsScore = min(log10(stars + 1) * 18, 45)
forksScore = min(log10(forks + 1) * 14, 30)
contributorsScore = min(contributorsCount * 2.5, 25)
communityScore = round(clamp(starsScore + forksScore + contributorsScore, 0, 100))
```

Release:

```txt
releaseScore = 20 when releasesCount is 0

recencyScore =
  55 when latest release is within 30 days
  42 when latest release is within 180 days
  28 when latest release is within 365 days
  12 otherwise

volumeScore = min(releasesCount, 10) * 4.5
releaseScore = round(clamp(recencyScore + volumeScore, 0, 100))
```

Repository:

```txt
readmeScore = 30 when README is detected
licenseScore = 22 when license is detected
languageScore = 14 when primary language is detected
topicsScore = min(topic count, 5) * 4
descriptionScore = 14 when description is non-empty
repositoryScore = round(clamp(readmeScore + licenseScore + languageScore + topicsScore + descriptionScore, 0, 100))
```

## Risk Flags

- `stale-activity`: last push is more than 180 days old.
- `issue-backlog`: more than 200 open issues and fewer than 5 issues closed in the last 30 days.
- `stale-release`: repository has releases, but the latest release is more than 365 days old.
- `missing-readme`: README is not detected through the GitHub API.
- `missing-license`: license metadata is absent.
