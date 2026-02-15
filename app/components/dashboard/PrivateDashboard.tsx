import { useMemo, useState } from 'react';

type AgentRole = 'Planner' | 'Researcher' | 'UX Designer' | 'Coder' | 'Tester';

type Agent = {
  id: string;
  name: string;
  role: AgentRole;
  status: 'Ready' | 'Working' | 'Blocked';
  specialty: string;
};

const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'BoltAdmin!2026';

const starterAgents: Agent[] = [
  {
    id: 'planner',
    name: 'Mission Planner',
    role: 'Planner',
    status: 'Ready',
    specialty: 'Roadmaps, milestones, and dependency graphs',
  },
  {
    id: 'researcher',
    name: 'Insight Researcher',
    role: 'Researcher',
    status: 'Ready',
    specialty: 'Market scans, SDK selection, and compliance checks',
  },
  {
    id: 'designer',
    name: 'Studio UX',
    role: 'UX Designer',
    status: 'Ready',
    specialty: 'Flows, design systems, interaction specs, and accessibility',
  },
  {
    id: 'coder',
    name: 'Code Architect',
    role: 'Coder',
    status: 'Ready',
    specialty: 'Scaffolding, integration code, and MCP adapters',
  },
  {
    id: 'tester',
    name: 'Quality Sentinel',
    role: 'Tester',
    status: 'Ready',
    specialty: 'E2E automation, performance gates, and regression suites',
  },
];

const integrationStack = [
  'OpenRouter multi-model routing',
  'GitHub + GitLab repositories',
  'Supabase / Neon / PlanetScale databases',
  'Cloudflare Workers + Vercel deployments',
  'Linear/Jira planning sync',
  'Slack + Discord release notifications',
  'Sentry + Datadog observability',
  'MCP tool registry and policy guardrails',
];

const previewFiles = [
  'app/root.tsx',
  'app/routes/_index.tsx',
  'agents/planner.yaml',
  'mcp/config.json',
  'tests/e2e/smoke.spec.ts',
];

export function PrivateDashboard() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [openRouterKey, setOpenRouterKey] = useState('');
  const [isProjectRunning, setIsProjectRunning] = useState(false);
  const [agents, setAgents] = useState(starterAgents);

  const canManageAgents = !isProjectRunning;

  const orchestratorMessage = useMemo(() => {
    if (isProjectRunning) {
      return 'Build execution is live. Agent topology is locked to keep run reproducible.';
    }

    return 'Ready for orchestration. Configure tools, then lock and launch project build.';
  }, [isProjectRunning]);

  const handleLogin = () => {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setLoginError('');

      return;
    }

    setLoginError('Invalid credentials. Use your private admin account.');
  };

  const handleAddAgent = () => {
    if (!canManageAgents) {
      return;
    }

    const id = `custom-${agents.length + 1}`;

    setAgents((current) => [
      ...current,
      {
        id,
        name: `Custom Agent ${current.length + 1}`,
        role: 'Researcher',
        status: 'Ready',
        specialty: 'Custom workflow extension',
      },
    ]);
  };

  const handleDeleteAgent = (id: string) => {
    if (!canManageAgents) {
      return;
    }

    if (starterAgents.some((agent) => agent.id === id)) {
      return;
    }

    setAgents((current) => current.filter((agent) => agent.id !== id));
  };

  if (!isAuthenticated) {
    return (
      <div className="mx-auto flex h-full min-h-[100vh] w-full max-w-2xl items-center justify-center px-6 py-12">
        <div className="w-full rounded-2xl border border-bolt-elements-borderColor bg-bolt-elements-background-depth-1 p-8 shadow-xl">
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-bolt-elements-textSecondary">
            Private Bolt AI Console
          </p>
          <h1 className="text-2xl font-semibold text-bolt-elements-textPrimary">Admin Sign In</h1>
          <p className="mt-2 text-sm text-bolt-elements-textSecondary">
            Single local account enabled. Username: <span className="font-semibold">{ADMIN_USERNAME}</span> / Password:{' '}
            <span className="font-semibold">{ADMIN_PASSWORD}</span>
          </p>

          <div className="mt-6 space-y-4">
            <label className="block text-sm text-bolt-elements-textSecondary">
              Username
              <input
                className="mt-2 w-full rounded-lg border border-bolt-elements-borderColor bg-bolt-elements-background-depth-2 px-3 py-2 text-bolt-elements-textPrimary outline-none"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </label>
            <label className="block text-sm text-bolt-elements-textSecondary">
              Password
              <input
                type="password"
                className="mt-2 w-full rounded-lg border border-bolt-elements-borderColor bg-bolt-elements-background-depth-2 px-3 py-2 text-bolt-elements-textPrimary outline-none"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <button
              type="button"
              className="w-full rounded-lg bg-accent-500 px-4 py-2 font-semibold text-black transition hover:brightness-110"
              onClick={handleLogin}
            >
              Enter Dashboard
            </button>
            {loginError ? <p className="text-sm text-red-400">{loginError}</p> : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[100vh] w-full flex-col bg-bolt-elements-background-depth-1 text-bolt-elements-textPrimary">
      <header className="border-b border-bolt-elements-borderColor px-6 py-4">
        <h1 className="text-xl font-semibold">Bolt AI Private Build Orchestrator</h1>
        <p className="text-sm text-bolt-elements-textSecondary">
          Cross-platform app factory with OpenRouter, MCP, and agentic pipelines.
        </p>
      </header>

      <div className="grid flex-1 grid-cols-12 gap-4 p-4">
        <aside className="col-span-3 rounded-xl border border-bolt-elements-borderColor bg-bolt-elements-background-depth-2 p-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-bolt-elements-textSecondary">
            Senior DevOps AI Assistant
          </h2>
          <p className="mt-2 text-sm">{orchestratorMessage}</p>

          <div className="mt-4 space-y-3">
            <label className="block text-xs text-bolt-elements-textSecondary">
              OpenRouter API Key
              <input
                type="password"
                value={openRouterKey}
                onChange={(event) => setOpenRouterKey(event.target.value)}
                placeholder="sk-or-v1-..."
                className="mt-2 w-full rounded-lg border border-bolt-elements-borderColor bg-bolt-elements-background-depth-3 px-3 py-2 text-sm"
              />
            </label>

            <button
              type="button"
              onClick={() => setIsProjectRunning((state) => !state)}
              className="w-full rounded-lg border border-accent-500 px-3 py-2 text-sm font-semibold text-accent-500"
            >
              {isProjectRunning ? 'Stop Build Session' : 'Start Build Session'}
            </button>

            <div className="rounded-lg border border-bolt-elements-borderColor bg-bolt-elements-background-depth-3 p-3 text-xs">
              <p>Temporary Environment Strategy</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-bolt-elements-textSecondary">
                <li>Spin isolated container per project branch.</li>
                <li>Inject secrets via one-time ephemeral vault token.</li>
                <li>Run lints/tests in sidecar workers before merge.</li>
                <li>Archive execution logs and destroy env automatically.</li>
              </ul>
            </div>
          </div>
        </aside>

        <main className="col-span-6 rounded-xl border border-bolt-elements-borderColor bg-bolt-elements-background-depth-2 p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-bolt-elements-textSecondary">
              Live Prototype Preview (Chrome OSS)
            </h2>
            <div className="flex gap-2 text-xs">
              <button type="button" className="rounded-md border border-bolt-elements-borderColor px-3 py-1">
                Edit Code
              </button>
              <button type="button" className="rounded-md border border-bolt-elements-borderColor px-3 py-1">
                Export Project
              </button>
              <button type="button" className="rounded-md border border-bolt-elements-borderColor px-3 py-1">
                Run Test Agents
              </button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4 rounded-lg border border-bolt-elements-borderColor bg-bolt-elements-background-depth-3 p-3">
              <p className="text-xs uppercase tracking-wide text-bolt-elements-textSecondary">Code Files</p>
              <ul className="mt-2 space-y-2 text-xs">
                {previewFiles.map((file) => (
                  <li key={file} className="rounded-md border border-bolt-elements-borderColor px-2 py-1">
                    {file}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-8 rounded-lg border border-bolt-elements-borderColor bg-black p-3">
              <div className="mb-2 flex items-center justify-between text-xs text-green-300">
                <span>chrome://preview/localhost:5173</span>
                <span>{isProjectRunning ? 'Running' : 'Idle'}</span>
              </div>
              <div className="h-72 rounded bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-700 p-3 text-xs text-zinc-100">
                <p className="font-semibold">Prototype Canvas</p>
                <p className="mt-2 text-zinc-300">Interactive rendering area for web/mobile/desktop builds.</p>
                <p className="mt-2 text-zinc-300">
                  Tester agent uses scripted browser automation and visual diff baselines.
                </p>
              </div>
            </div>
          </div>
        </main>

        <section className="col-span-3 space-y-4">
          <div className="rounded-xl border border-bolt-elements-borderColor bg-bolt-elements-background-depth-2 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-bolt-elements-textSecondary">
                Agent Engine
              </h2>
              <button
                type="button"
                onClick={handleAddAgent}
                disabled={!canManageAgents}
                className="rounded-md border border-bolt-elements-borderColor px-2 py-1 text-xs disabled:opacity-40"
              >
                Add Agent
              </button>
            </div>
            <p className="mb-3 text-xs text-bolt-elements-textSecondary">
              Agent add/delete is disabled once project build starts.
            </p>
            <ul className="space-y-2 text-xs">
              {agents.map((agent) => (
                <li key={agent.id} className="rounded-lg border border-bolt-elements-borderColor p-2">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{agent.name}</p>
                    <button
                      type="button"
                      className="text-red-300 disabled:opacity-30"
                      onClick={() => handleDeleteAgent(agent.id)}
                      disabled={!canManageAgents || starterAgents.some((starter) => starter.id === agent.id)}
                    >
                      Delete
                    </button>
                  </div>
                  <p className="text-bolt-elements-textSecondary">{agent.role}</p>
                  <p className="mt-1 text-bolt-elements-textTertiary">{agent.specialty}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-bolt-elements-borderColor bg-bolt-elements-background-depth-2 p-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-bolt-elements-textSecondary">
              Latest Tools & Integrations
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-bolt-elements-textSecondary">
              {integrationStack.map((integration) => (
                <li key={integration}>{integration}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
