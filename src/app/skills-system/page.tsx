import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Skills System',
  description: 'Skills framework and capabilities in the Hachi AI System',
}

export default function SkillsSystem() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Skills System</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Available Skills</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="font-semibold mb-2">Core Skills</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>cron - Scheduled tasks</li>
              <li>skill-creator - Create new skills</li>
              <li>weather - Weather data</li>
              <li>github - GitHub integration</li>
              <li>memory - Memory management</li>
              <li>tmux - Terminal multiplexing</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Status</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>✅ Available</li>
              <li>✅ Available</li>
              <li>✅ Available</li>
              <li>✅ Available</li>
              <li>✅ Available</li>
              <li>✅ Available</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Skill Structure</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Skills root: /home/geonu/hachi/hachi/skills/
Each skill includes:
- SKILL.md documentation
- Implementation code
- Configuration`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Skill Capabilities</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>cron</strong> - Schedule and manage recurring tasks</li>
          <li><strong>skill-creator</strong> - Generate new skill templates</li>
          <li><strong>weather</strong> - Fetch and display weather information</li>
          <li><strong>github</strong> - Repository and issue management</li>
          <li><strong>memory</strong> - Persistent memory operations</li>
          <li><strong>tmux</strong> - Terminal session management</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Creating New Skills</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`1. Create skill directory in /home/geonu/hachi/hachi/skills/
2. Add SKILL.md with documentation
3. Implement skill functionality
4. Update skill registry
5. Test skill integration`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Skill Integration</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Skills integrate with dispatcher tools</li>
          <li>Consistent error handling</li>
          <li>Shared authentication where applicable</li>
          <li>Resource cleanup on failure</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Future Skills</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Planned additions:
- Enhanced git operations
- Database integrations
- API connectors
- Data processing pipelines`}
          </pre>
        </div>
      </div>
    </div>
  )
}