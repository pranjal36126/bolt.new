# Private Bolt AI Dashboard Blueprint

## Product intent

Build a private, single-admin control center for running AI-agent-powered software factories with OpenRouter as the model gateway. The dashboard focuses on cross-platform output (web, desktop, mobile APIs) and secure orchestration of temporary build environments.

## Single admin access

- **Username**: `admin`
- **Password**: `BoltAdmin!2026`
- Scope: local prototype login for personal project use only.

## Core agent workflow

1. **Planner Agent**
   - Converts goals into milestones and dependency maps.
   - Defines build phases and quality gates.
2. **Researcher Agent**
   - Performs framework/tool scans and API compatibility checks.
   - Produces feasibility notes and risk register.
3. **UX Designer Agent**
   - Creates interaction architecture and visual system guidance.
   - Publishes responsive design + accessibility constraints.
4. **Coder Agent**
   - Scaffolds project, implements features, wires integrations.
   - Generates migration scripts and environment manifests.
5. **Tester Agent**
   - Runs browser automation, API contract tests, and regression checks.
   - Produces release confidence score and issue triage.

## Agent engine rules

- Agents are visible in an “Agent Engine” panel.
- User can add/delete custom agents before execution starts.
- Once build starts, agent topology is locked to preserve deterministic runs.

## Temporary environment architecture

- Per-project ephemeral execution containers.
- Branch-specific filesystem snapshots.
- One-time secret injection tokens (short TTL).
- Sidecar services for lint/test/security scans.
- Automatic teardown + log archival after completion.

## Dashboard feature map

- Left: Senior DevOps orchestration panel (session controls, secret readiness, environment policy).
- Center: Live preview workspace with Chrome OSS simulation, code file list, edit/export actions.
- Right: Agent Engine plus integrations catalog.
- Global: OpenRouter key entry, execution state, and build lock behavior.

## MCP and third-party integrations

- MCP registry and tool policies.
- GitHub/GitLab repositories.
- Supabase/Neon/PlanetScale database options.
- Cloudflare/Vercel deployment targets.
- Jira/Linear planning sync.
- Slack/Discord notifications.
- Sentry/Datadog observability hooks.

## Recommended near-term upgrades

- Store admin credential in encrypted local settings instead of plain source constants.
- Add role-based auth if expanding beyond single personal usage.
- Add real embedded browser runtime channel for tester automation and screenshot diffs.
- Persist agent definitions and pipeline templates in a local database.
- Add release report generation (architecture summary, test evidence, deployment manifest).
