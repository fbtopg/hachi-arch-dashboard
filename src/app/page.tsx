import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hachi System Overview',
  description: 'Overview of the Hachi AI System Architecture',
}

export default function Overview() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Hachi System Overview</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <p className="lead mb-6">
          Hachi is an advanced AI system with a modular architecture designed for robust and secure operation.
          The system operates as a service-based application with careful process management and sophisticated message routing.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Key Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Single-owner process model with systemd service management</li>
          <li>Sophisticated message routing and worker delegation</li>
          <li>Built-in security controls and process isolation</li>
          <li>Extensible skills system</li>
          <li>Persistent memory and context management</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Core Components</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Flow:
  Channels → MessageBus (lanes) → Dispatcher (AgentLoop) → SubagentManager/workers
  → Tools/Providers → Bus outbound → Channels`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Runtime Profile</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="font-semibold mb-2">System Details</h3>
            <ul className="list-none space-y-1">
              <li>System name: Hachi</li>
              <li>Gateway process: hachi gateway</li>
              <li>Service: hachi-gateway.service</li>
              <li>Health port: 18791</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Management</h3>
            <ul className="list-none space-y-1">
              <li>Primary channel: Telegram</li>
              <li>Orphan guard: Active monitoring</li>
              <li>Process ownership: Single-owner</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}