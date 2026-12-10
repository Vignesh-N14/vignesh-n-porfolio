import React from 'react';
import {
  ArrowDown,
  ArrowUp,
  Database,
  GitBranch,
  MonitorSmartphone,
  Server,
} from 'lucide-react';
import type { ArchitectureLayer } from '../utils/portfolioData';

interface ProjectMateArchitectureDiagramProps {
  architectureLayers: ArchitectureLayer[];
}

export const ProjectMateArchitectureDiagram: React.FC<ProjectMateArchitectureDiagramProps> = ({
  architectureLayers,
}) => {
  const frontendLayer = architectureLayers[0];
  const backendLayer = architectureLayers[1];
  const databaseLayer = architectureLayers[2];

  return (
    <figure
      data-testid="projectmate-architecture-diagram"
      aria-labelledby="projectmate-arch-diagram-caption"
      className="rounded-2xl border border-[var(--border-medium)] bg-[var(--bg-surface-strong)] p-4 sm:p-5"
    >
      <figcaption id="projectmate-arch-diagram-caption" className="sr-only">
        System architecture diagram for ProjectMate showing the React.js frontend exchanging HTTP
        requests and JSON responses with a Python and Django backend application containing a
        Django REST Framework API layer, a Django business logic and ORM layer with GitHub
        repository integration, and a SQLite relational database.
      </figcaption>

      {/* Diagram Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 mb-4">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-accent)]">
          <span className="h-2 w-2 rounded-full bg-[#F36B3B]" aria-hidden="true" />
          <span>Full-Stack Request &amp; Data Flow</span>
        </span>
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
          React · Django REST API · SQLite
        </span>
      </div>

      {/* Node-and-Arrow Flow */}
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,0.88fr)_68px_minmax(0,1.32fr)_40px_minmax(0,0.82fr)] items-stretch md:items-center gap-2.5 md:gap-0">
        {/* Node 1: React.js Frontend */}
        <div
          data-testid="pm-arch-node-frontend"
          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 sm:p-4 flex flex-col justify-between shadow-xs"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-accent)]">
                01 · Frontend
              </span>
              <MonitorSmartphone className="w-4 h-4 text-[#F36B3B] shrink-0" aria-hidden="true" />
            </div>
            <p className="mt-1.5 font-display text-sm sm:text-[15px] font-bold text-[var(--text-primary)] leading-snug">
              React.js {frontendLayer?.layer ?? 'Frontend Client'}
            </p>
            <p className="mt-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
              {frontendLayer?.technologies ?? 'React · JavaScript · Bootstrap'}
            </p>
          </div>
          <p className="mt-2.5 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
            {frontendLayer?.responsibility ??
              'Responsive views for project discovery, skill profiles, team join requests, and task boards.'}
          </p>
        </div>

        {/* Connector 1: HTTP Requests & JSON Responses */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center justify-center gap-1 py-0.5 md:py-0 md:px-1"
        >
          {/* Mobile Vertical Connector */}
          <div className="flex md:hidden items-center justify-center gap-3 text-[10px] font-mono text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1 text-[var(--text-accent)] font-semibold">
              <ArrowDown className="w-3.5 h-3.5 text-[#F36B3B]" />
              <span>HTTP Req</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <ArrowUp className="w-3.5 h-3.5" />
              <span>JSON Res</span>
            </span>
          </div>

          {/* Desktop Horizontal Bidirectional SVG Connector */}
          <div className="hidden md:flex flex-col items-center w-full gap-1.5">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--text-accent)]">
              HTTP Req
            </span>
            <svg viewBox="0 0 60 32" className="w-full h-8 overflow-visible" fill="none">
              <defs>
                <marker
                  id="pm-arch-arrow-accent"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#F36B3B" />
                </marker>
                <marker
                  id="pm-arch-arrow-muted"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor" />
                </marker>
              </defs>
              <line
                x1="2"
                y1="7"
                x2="54"
                y2="7"
                stroke="#F36B3B"
                strokeWidth="1.75"
                strokeLinecap="round"
                markerEnd="url(#pm-arch-arrow-accent)"
              />
              <line
                x1="58"
                y1="25"
                x2="6"
                y2="25"
                className="text-[var(--text-secondary)]"
                stroke="currentColor"
                strokeOpacity="0.7"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                strokeLinecap="round"
                markerEnd="url(#pm-arch-arrow-muted)"
              />
            </svg>
            <span className="font-mono text-[9px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
              JSON Res
            </span>
          </div>
        </div>

        {/* Node 2: Unified Django Backend Application (DRF API + Django Logic/ORM) */}
        <div
          data-testid="pm-arch-node-backend"
          className="rounded-xl border border-[#F36B3B]/45 bg-[var(--bg-canvas)] p-3.5 sm:p-4 shadow-xs"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-accent)]">
              02 · Backend Application
            </span>
            <Server className="w-4 h-4 text-[#F36B3B] shrink-0" aria-hidden="true" />
          </div>
          <p className="mt-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
            {backendLayer?.technologies ?? 'Python · Django · Django REST Framework'}
          </p>

          {/* Logical Layer A: Django REST Framework API */}
          <div className="mt-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] p-2.5">
            <p className="font-display text-xs sm:text-[13px] font-bold text-[var(--text-primary)]">
              Django REST Framework API
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)] leading-snug">
              REST API endpoints, authentication, and JSON serialization.
            </p>
          </div>

          <div aria-hidden="true" className="flex justify-center py-1">
            <span className="h-2.5 w-px bg-[#F36B3B]/70" />
          </div>

          {/* Logical Layer B: Django Business Logic & ORM */}
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] p-2.5">
            <p className="font-display text-xs sm:text-[13px] font-bold text-[var(--text-primary)]">
              Django Business Logic &amp; ORM
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)] leading-snug">
              {backendLayer?.responsibility ??
                'REST API endpoints handling authentication, skill verification, developer matching, notifications, and GitHub repository integration.'}
            </p>
          </div>

          {/* Verified GitHub Repository Integration Link */}
          <div className="mt-2.5 pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
              <GitBranch className="w-3.5 h-3.5 text-[#F36B3B] shrink-0" aria-hidden="true" />
              <span>GitHub Integration</span>
            </span>
            <span className="font-mono text-[10px] text-[var(--text-secondary)]">
              Repository linkage
            </span>
          </div>
        </div>

        {/* Connector 2: ORM <-> SQLite */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center justify-center py-0.5 md:py-0"
        >
          <div className="flex md:hidden items-center justify-center gap-1.5 text-[10px] font-mono text-[var(--text-secondary)]">
            <ArrowDown className="w-3.5 h-3.5 text-[#F36B3B]" />
            <span>Django ORM</span>
          </div>
          <div className="hidden md:flex flex-col items-center w-full gap-1">
            <span className="font-mono text-[9px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
              ORM
            </span>
            <svg viewBox="0 0 36 28" className="w-9 h-7 overflow-visible" fill="none">
              <defs>
                <marker
                  id="pm-orm-arrow-accent"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#F36B3B" />
                </marker>
                <marker
                  id="pm-orm-arrow-muted"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor" />
                </marker>
              </defs>
              <line
                x1="2"
                y1="9"
                x2="31"
                y2="9"
                stroke="#F36B3B"
                strokeWidth="1.75"
                strokeLinecap="round"
                markerEnd="url(#pm-orm-arrow-accent)"
              />
              <line
                x1="34"
                y1="21"
                x2="5"
                y2="21"
                className="text-[var(--text-secondary)]"
                stroke="currentColor"
                strokeOpacity="0.65"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                strokeLinecap="round"
                markerEnd="url(#pm-orm-arrow-muted)"
              />
            </svg>
          </div>
        </div>

        {/* Node 3: SQLite Database */}
        <div
          data-testid="pm-arch-node-database"
          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 sm:p-4 flex flex-col justify-between shadow-xs"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-accent)]">
                03 · Persistence
              </span>
              <Database className="w-4 h-4 text-[#F36B3B] shrink-0" aria-hidden="true" />
            </div>
            <p className="mt-1.5 font-display text-sm sm:text-[15px] font-bold text-[var(--text-primary)] leading-snug">
              SQLite {databaseLayer?.layer ?? 'Database'}
            </p>
            <p className="mt-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
              {databaseLayer?.technologies ?? 'SQLite'}
            </p>
          </div>
          <p className="mt-2.5 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
            {databaseLayer?.responsibility ??
              'Relational persistence for user profiles, verified skills, projects, teams, tasks, and activity history.'}
          </p>
        </div>
      </div>
    </figure>
  );
};
