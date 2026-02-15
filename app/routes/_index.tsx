import { json, type MetaFunction } from '@remix-run/cloudflare';
import { ClientOnly } from 'remix-utils/client-only';
import { PrivateDashboard } from '~/components/dashboard/PrivateDashboard';

export const meta: MetaFunction = () => {
  return [
    { title: 'Bolt Private Dashboard' },
    {
      name: 'description',
      content:
        'Private admin dashboard for orchestrating AI agents, previews, and MCP-integrated cross-platform app builds.',
    },
  ];
};

export const loader = () => json({});

export default function Index() {
  return (
    <ClientOnly
      fallback={<div className="p-6 text-sm text-bolt-elements-textSecondary">Loading private dashboard...</div>}
    >
      {() => <PrivateDashboard />}
    </ClientOnly>
  );
}
