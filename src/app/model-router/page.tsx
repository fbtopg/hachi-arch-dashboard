import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Model Router',
  description: 'Model routing and task classification in the Hachi AI System',
}

export default function ModelRouter() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Model Router</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Task Classification</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="font-semibold mb-2">Task Categories</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>SIMPLE tasks</li>
              <li>MODERATE tasks</li>
              <li>COMPLEX tasks</li>
              <li>CRITICAL tasks</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Classification Factors</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Task complexity</li>
              <li>Resource requirements</li>
              <li>Security implications</li>
              <li>System impact</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Routing Rules</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`- COMPLEX tasks with code markers upgrade from MODERATE
- Schema/scaffold/generate/setup tasks are weighted (2)
- Self-knowledge carve-out in dispatcher delegation
- Verify rule scoped to external state`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Model Configuration</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`HACHI_DISPATCHER_MODEL=openrouter/anthropic/claude-3.5-sonnet
HACHI_CAPABILITY_MODE=max
HACHI_DISPATCHER_AUTO_DELEGATE=0
HACHI_DISPATCHER_MAX_ITERATIONS=36`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Safety Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Code task guards in routing</li>
          <li>Shell safety mechanisms</li>
          <li>Timeout chains</li>
          <li>Workspace isolation</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Recent Updates</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`2026-02-16:
- Added schema/scaffold/generate/set up/configure/integrate to
  _COMPLEX_KEYWORDS (weight 2)
- Added code-task guard in route()
- MODERATE tasks with code markers upgrade to COMPLEX
- Added safety net mechanisms`}
          </pre>
        </div>
      </div>
    </div>
  )
}