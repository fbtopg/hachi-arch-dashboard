import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'System Architecture',
  description: 'Detailed system architecture of the Hachi AI System',
}

export default function SystemArchitecture() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">System Architecture</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Boot Sequence</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`hachi gateway
└─ Load config → Provider → MessageBus → SessionManager
   └─ AgentLoop(workspace)
      ├─ ContextBuilder
      ├─ 10 base tools + 3 subsystem tools = 13 total
      └─ Subsystems: checkpoints, yield, metacognition, shared_memory,
         router, subagent_mgr, brancher, validator, planner, cache`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Available Tools</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="font-semibold mb-2">Dispatcher Tools (13)</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>read_file, write_file, edit_file</li>
              <li>list_dir, exec</li>
              <li>web_search, web_fetch</li>
              <li>message, spawn</li>
              <li>cron, speculative_branch</li>
              <li>validate, plan</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Worker Tools (7)</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>read_file, write_file, edit_file</li>
              <li>list_dir, exec</li>
              <li>web_search, web_fetch</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Configuration</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <h3 className="font-semibold mb-2">Key Environment Variables</h3>
          <pre className="whitespace-pre-wrap">
{`HACHI_DISPATCHER_MODEL=openrouter/anthropic/claude-3.5-sonnet
HACHI_CAPABILITY_MODE=max
HACHI_WORKER_MAX_CONCURRENT=12
HACHI_WORKER_MAX_ITERATIONS=20
HACHI_DISPATCHER_MAX_ITERATIONS=36
HACHI_DISPATCHER_AUTO_DELEGATE=0
HACHI_DISPATCHER_HISTORY_MESSAGES=36
HACHI_MAX_FANOUT=12
HACHI_FANOUT_MODE=max`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Process Management</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Start:   systemctl --user start hachi-gateway.service
Stop:    systemctl --user stop hachi-gateway.service
Restart: systemctl --user restart hachi-gateway.service
Logs:    journalctl --user -u hachi-gateway.service -f`}
          </pre>
        </div>
      </div>
    </div>
  )
}