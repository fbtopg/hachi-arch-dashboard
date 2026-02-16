import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Deployment',
  description: 'Deployment and operations guide for the Hachi AI System',
}

export default function Deployment() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Deployment</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <h2 className="text-2xl font-semibold mt-8 mb-4">Service Management</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Start:   systemctl --user start hachi-gateway.service
Stop:    systemctl --user stop hachi-gateway.service
Restart: systemctl --user restart hachi-gateway.service
Logs:    journalctl --user -u hachi-gateway.service -f`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Gateway Process</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Process: hachi gateway
Service: hachi-gateway.service (user systemd)
Orphan guard: hachi-orphan-guard.timer (every ~20s)
Health port: 18791`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Configuration Files</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Config file: ~/.hachi/config.json
Systemd overrides: ~/.config/systemd/user/hachi-gateway.service
Trust config: ~/.codex/config.toml`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Environment Setup</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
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

        <h2 className="text-2xl font-semibold mt-8 mb-4">Health Monitoring</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Health port: 18791</li>
          <li>Orphan guard monitoring every ~20s</li>
          <li>Systemd service supervision</li>
          <li>Process ID tracking and duplicate prevention</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Rollback Procedures</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`Emergency stop:
  systemctl --user stop hachi-gateway.service

Process kill:
  killall hachi-gateway

Service restart:
  systemctl --user restart hachi-gateway.service`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Directory Structure</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
          <pre className="whitespace-pre-wrap">
{`/home/geonu/hachi/
  ├─ hachi/          # Core system
  ├─ memory/        # Memory storage
  ├─ skills/        # Skill implementations
  └─ archive/       # Archived data`}
          </pre>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Maintenance Tasks</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Regular log rotation</li>
          <li>Memory cleanup</li>
          <li>Service health checks</li>
          <li>Configuration backups</li>
        </ul>
      </div>
    </div>
  )
}