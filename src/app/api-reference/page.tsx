import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'API Reference',
  description: 'API reference for the Hachi AI System',
}

export default function ApiReference() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">API Reference</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Dispatcher Tools</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Available Tools (13):
  read_file, write_file, edit_file,
  list_dir, exec,
  web_search, web_fetch,
  message, spawn,
  cron, speculative_branch,
  validate, plan`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Worker Tools</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Available Tools (7):
  read_file, write_file, edit_file,
  list_dir, exec,
  web_search, web_fetch`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Tool Specifications</h2>
        
        <h3 className="text-xl font-semibold mt-6 mb-2">File Operations</h3>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`read_file(path: string): string
  Read the contents of a file

write_file(path: string, content: string): void
  Write content to a file

edit_file(path: string, old_text: string, new_text: string): void
  Edit a file by replacing text

list_dir(path: string): string[]
  List directory contents`}
          </pre>
        </div>

        <h3 className="text-xl font-semibold mt-6 mb-2">Execution</h3>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`exec(command: string, working_dir?: string): string
  Execute a shell command
  Timeout: 180s → 360s (increased)`}
          </pre>
        </div>

        <h3 className="text-xl font-semibold mt-6 mb-2">Web Operations</h3>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`web_search(query: string, count?: number): SearchResult[]
  Search the web

web_fetch(url: string, extractMode?: string): string
  Fetch and extract web page content`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Configuration API</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Config: ~/.hachi/config.json
Systemd: ~/.config/systemd/user/hachi-gateway.service
Health: http://localhost:18791/health`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">System Constants</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`HACHI_WORKER_MAX_CONCURRENT=12
HACHI_WORKER_MAX_ITERATIONS=20
HACHI_DISPATCHER_MAX_ITERATIONS=36
HACHI_CODEX_MAX_CONCURRENT=4
HACHI_DISPATCHER_HISTORY_MESSAGES=36
HACHI_MAX_FANOUT=12`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Error Codes</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>stale/invalid - Authentication expired</li>
          <li>not_authenticated - Missing credentials</li>
          <li>unknown(network) - Network issues</li>
          <li>workspace_conflict - Resource collision</li>
          <li>usage_limit_reached - Quota exceeded</li>
        </ul>
      </div>
    </div>
  )
}