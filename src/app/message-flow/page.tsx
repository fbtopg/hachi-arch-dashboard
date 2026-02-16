import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Message Flow',
  description: 'Message flow and routing in the Hachi AI System',
}

export default function MessageFlow() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Message Flow</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Message Pipeline</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Channels → MessageBus (lanes) → Dispatcher (AgentLoop) → SubagentManager/workers
→ Tools/Providers → Bus outbound → Channels`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Message Bus</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Manages message lanes for different types of communication</li>
          <li>Handles routing between components</li>
          <li>Implements message priority and queueing</li>
          <li>Provides message persistence and recovery</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Dispatcher</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Routes messages to appropriate workers</li>
          <li>Manages worker lifecycle and task delegation</li>
          <li>Handles message routing decisions</li>
          <li>Implements load balancing and worker selection</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Message Types</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="font-semibold mb-2">System Messages</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Control messages</li>
              <li>Status updates</li>
              <li>Health checks</li>
              <li>System commands</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Task Messages</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>User requests</li>
              <li>Task assignments</li>
              <li>Progress updates</li>
              <li>Results and responses</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Configuration Settings</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`HACHI_DISPATCHER_HISTORY_MESSAGES=36
HACHI_MAX_FANOUT=12
HACHI_FANOUT_MODE=max
HACHI_WORKER_MAX_CONCURRENT=12`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Error Handling</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Message retry mechanisms</li>
          <li>Error recovery procedures</li>
          <li>Dead letter queues</li>
          <li>Circuit breakers for failing components</li>
        </ul>
      </div>
    </div>
  )
}