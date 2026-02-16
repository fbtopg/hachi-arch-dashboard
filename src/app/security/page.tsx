import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Security',
  description: 'Security features and controls in the Hachi AI System',
}

export default function Security() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Security</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Security Architecture</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Single-owner policy:
- Never run manual + service simultaneously
- Orphan guard kills duplicate PIDs
- Preserves service MainPID
- Process isolation enforced`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Shell Safety Guards</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Fixed shell safety guard blocking codex exec commands</li>
          <li>Timeout chain: ExecTool 180s → 360s</li>
          <li>Workspace trust validation</li>
          <li>Command execution restrictions</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Authentication Controls</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Auth status claims:
- GitHub/Vercel/Supabase: hachi auth status --json
- Classify failures as:
  - stale/invalid
  - not_authenticated
  - unknown(network)`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Authorization Model</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Single-owner process management</li>
          <li>User-level systemd service</li>
          <li>Workspace isolation</li>
          <li>Tool permission boundaries</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Data Protection</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Workspace directory restrictions</li>
          <li>Configuration file security</li>
          <li>Memory encryption (future)</li>
          <li>Audit logging</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Code Security</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Safety measures:
- No pseudo tool-call markup in plain text
- Never emit <function_calls> or <invoke ...>
- Use actual tool calls only
- Canonical execution root enforced`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Audit & Monitoring</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Systemd journal logging</li>
          <li>Orphan guard monitoring</li>
          <li>Health port checks (18791)</li>
          <li>Error tracking and reporting</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Best Practices</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Regular security updates</li>
          <li>Least privilege principle</li>
          <li>Input validation</li>
          <li>Output sanitization</li>
        </ul>
      </div>
    </div>
  )
}