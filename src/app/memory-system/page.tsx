import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Memory System',
  description: 'Memory management and persistence in the Hachi AI System',
}

export default function MemorySystem() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Memory System</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Memory Components</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="font-semibold mb-2">Core Files</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>MEMORY.md - Core memory store</li>
              <li>HISTORY.md - Interaction history</li>
              <li>Reports directory</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Memory Types</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Short-term memory</li>
              <li>Long-term memory</li>
              <li>Episodic memory</li>
              <li>Semantic memory</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Key Paths</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`- Memory: /home/geonu/hachi/memory/MEMORY.md
- History log: /home/geonu/hachi/memory/HISTORY.md
- Reports: /home/geonu/hachi/memory/reports/`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Memory Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Persistent storage across sessions</li>
          <li>Structured memory organization</li>
          <li>Memory indexing and search</li>
          <li>Memory consolidation</li>
          <li>Context-aware recall</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Memory Operations</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="font-semibold mb-2">Write Operations</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Memory creation</li>
              <li>Memory updates</li>
              <li>Memory consolidation</li>
              <li>Report generation</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Read Operations</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Memory retrieval</li>
              <li>Context building</li>
              <li>History lookup</li>
              <li>Report access</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Advanced Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Memory compression</li>
          <li>Semantic linking</li>
          <li>Priority-based retention</li>
          <li>Context-aware pruning</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Future Development</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Planned Features:
- Enhanced memory compression
- Improved semantic search
- Better context awareness
- Semantic memoization`}
          </pre>
        </div>
      </div>
    </div>
  )
}