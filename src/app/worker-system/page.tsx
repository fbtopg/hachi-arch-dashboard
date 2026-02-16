import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Worker System',
  description: 'Worker management and task execution in the Hachi AI System',
}

export default function WorkerSystem() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Worker System</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Worker Tools</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Available Tools (7):
- read_file
- write_file
- edit_file
- list_dir
- exec
- web_search
- web_fetch`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Worker Configuration</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`HACHI_WORKER_MAX_CONCURRENT=12
HACHI_WORKER_MAX_ITERATIONS=20
HACHI_CODEX_MAX_CONCURRENT=4`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Recent Improvements</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Added per-workspace codex lock (_codex_workspace_locks)</li>
          <li>Serialized codex within same directory tree</li>
          <li>Prevents parallel collision</li>
          <li>Lock ordering: workspace → semaphore (no deadlock)</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Codex Integration</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Added codex budget soft pre-check</li>
          <li>{"Remaining < 20 → skip codex, go native from start"}</li>
          <li>Avoids mid-task usage limit death</li>
          <li>Added partial work context injection on codex failure</li>
          <li>Added +10 iteration boost when codex blocked/failed</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Worker Rules</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Stay focused - complete only the assigned task</li>
          <li>Do not initiate conversations or take on side tasks</li>
          <li>Be concise but informative in findings</li>
          <li>Do not claim completion without verification evidence</li>
          <li>Minimize token/tool usage</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Safety Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Added _sanitize_worker_output()</li>
          <li>Strips leaked tokens and tool call blocks</li>
          <li>Applied in _announce_result()</li>
          <li>Added announcement honesty directive</li>
          <li>Does not report incomplete work as successful</li>
        </ul>
      </div>
    </div>
  )
}