import React from 'react';
import { ArrowDown, Bluetooth, Monitor, Smartphone, Wifi } from 'lucide-react';
import type { ArchitectureLayer } from '../utils/portfolioData';

interface AndroidArchitectureDiagramProps {
  architectureLayers: ArchitectureLayer[];
}

export const AndroidArchitectureDiagram: React.FC<AndroidArchitectureDiagramProps> = ({
  architectureLayers,
}) => {
  const clientLayer = architectureLayers[0];
  const targetLayer = architectureLayers[2];

  return (
    <figure
      data-testid="android-architecture-diagram"
      aria-labelledby="android-arch-diagram-caption"
      className="rounded-2xl border border-[var(--border-medium)] bg-[var(--bg-surface-strong)] p-4 sm:p-5"
    >
      {/* Conceptual Label Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 mb-4">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-accent)]">
          <span className="h-2 w-2 rounded-full bg-[#F36B3B]" aria-hidden="true" />
          <span>Conceptual Client–Server Diagram</span>
        </span>
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
          Separate Wireless Paths · Simulation Study
        </span>
      </div>

      {/* Node-and-Arrow Flow */}
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_36px_minmax(0,1.08fr)_36px_minmax(0,1fr)] items-stretch md:items-center gap-2.5 md:gap-0">
        {/* Node 1: Android Application */}
        <div
          data-testid="arch-node-client"
          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 sm:p-4 flex flex-col justify-between shadow-xs"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-accent)]">
                01 · Android App
              </span>
              <Smartphone className="w-4 h-4 text-[#F36B3B] shrink-0" aria-hidden="true" />
            </div>
            <p className="mt-1.5 font-display text-sm sm:text-[15px] font-bold text-[var(--text-primary)] leading-snug">
              {clientLayer?.layer ?? 'Android Client'}
            </p>
            <p className="mt-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
              {clientLayer?.technologies ?? 'Java · Android SDK'}
            </p>
          </div>
          <p className="mt-2.5 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
            {clientLayer?.responsibility ??
              'Captures pointer movements and keyboard input actions on the mobile device.'}
          </p>
        </div>

        {/* Connector 1 -> 2 (Mobile vertical / Desktop SVG split) */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center py-0.5 md:py-0 md:h-full"
        >
          <ArrowDown className="w-4 h-4 text-[#F36B3B] md:hidden motion-reduce:transition-none" />
          <svg
            viewBox="0 0 36 140"
            className="hidden md:block w-9 h-36 overflow-visible"
            fill="none"
          >
            <defs>
              <marker
                id="android-arch-arrow-accent"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#F36B3B" />
              </marker>
              <marker
                id="android-arch-arrow-muted"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor" />
              </marker>
            </defs>
            <path
              d="M 2 70 C 15 70, 16 34, 31 34"
              stroke="#F36B3B"
              strokeWidth="1.75"
              strokeLinecap="round"
              markerEnd="url(#android-arch-arrow-accent)"
            />
            <path
              d="M 2 70 C 15 70, 16 106, 31 106"
              className="text-[var(--text-secondary)]"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeLinecap="round"
              markerEnd="url(#android-arch-arrow-muted)"
            />
          </svg>
        </div>

        {/* Node Group 2: Separate Conceptual Wireless Paths */}
        <div
          data-testid="arch-node-transports"
          aria-label="Conceptual wireless communication paths"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5"
        >
          <div className="rounded-xl border border-[#F36B3B]/45 bg-[var(--bg-canvas)] p-3 sm:p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-accent)]">
                <Wifi className="w-3.5 h-3.5 text-[#F36B3B]" aria-hidden="true" />
                <span>Wi-Fi · Sockets</span>
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F36B3B]" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-xs sm:text-[13px] font-semibold text-[var(--text-primary)]">
              Wi-Fi Socket Communication
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)] leading-snug">
              Wi-Fi-based socket communication for simulating remote input commands.
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 sm:p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                <Bluetooth className="w-3.5 h-3.5 text-[var(--text-primary)]" aria-hidden="true" />
                <span>Bluetooth</span>
              </span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-1.5 text-xs sm:text-[13px] font-semibold text-[var(--text-primary)]">
              Bluetooth Communication
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)] leading-snug">
              Bluetooth device pairing for simulated mouse and keyboard interactions.
            </p>
          </div>
        </div>

        {/* Connector 2 -> 3 (Mobile vertical / Desktop SVG merge) */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center py-0.5 md:py-0 md:h-full"
        >
          <ArrowDown className="w-4 h-4 text-[#F36B3B] md:hidden motion-reduce:transition-none" />
          <svg
            viewBox="0 0 36 140"
            className="hidden md:block w-9 h-36 overflow-visible"
            fill="none"
          >
            <path
              d="M 3 34 C 18 34, 18 56, 31 56"
              stroke="#F36B3B"
              strokeWidth="1.75"
              strokeLinecap="round"
              markerEnd="url(#android-arch-arrow-accent)"
            />
            <path
              d="M 3 106 C 18 106, 18 84, 31 84"
              className="text-[var(--text-secondary)]"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeLinecap="round"
              markerEnd="url(#android-arch-arrow-muted)"
            />
          </svg>
        </div>

        {/* Node 3: PC-Side Command Handling & Remote Control Simulation */}
        <div
          data-testid="arch-node-target"
          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 sm:p-4 flex flex-col justify-between shadow-xs"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-accent)]">
                03 · PC Handling
              </span>
              <Monitor className="w-4 h-4 text-[#F36B3B] shrink-0" aria-hidden="true" />
            </div>
            <p className="mt-1.5 font-display text-sm sm:text-[15px] font-bold text-[var(--text-primary)] leading-snug">
              {targetLayer?.layer ?? 'Input Simulation'}
            </p>
            <p className="mt-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
              Windows Simulation · Mouse &amp; Keyboard
            </p>
          </div>
          <p className="mt-2.5 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
            {targetLayer?.responsibility ??
              'Receives transmitted input commands to test remote mouse and keyboard behavior in Windows simulation setups.'}
          </p>
        </div>
      </div>

      {/* Accessible Text Explanation */}
      <figcaption
        id="android-arch-diagram-caption"
        className="mt-3.5 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-secondary)] leading-relaxed"
      >
        Conceptual flow only: an Android application (Java, Android SDK) sends simulated remote PC
        control actions across separate Wi-Fi socket or Bluetooth study paths to PC-side command
        handling in a Windows simulation environment. Specific PC server technologies and low-level
        protocol framing are not specified in the project documentation.
      </figcaption>
    </figure>
  );
};
