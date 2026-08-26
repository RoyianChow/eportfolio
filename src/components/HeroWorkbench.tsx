"use client";

import {
  Accessibility,
  CheckCircle2,
  Code2,
  Component,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";
import { useState } from "react";

const deviceModes = [
  { id: "desktop", label: "Desktop", detail: "Fluid two-column layout", Icon: Monitor },
  { id: "tablet", label: "Tablet", detail: "Balanced compact layout", Icon: Tablet },
  { id: "mobile", label: "Mobile", detail: "Focused single-column layout", Icon: Smartphone },
] as const;

type DeviceMode = (typeof deviceModes)[number]["id"];

export function HeroWorkbench() {
  const [mode, setMode] = useState<DeviceMode>("desktop");
  const activeMode = deviceModes.find((item) => item.id === mode) ?? deviceModes[0];

  return (
    <div className="hero-showcase" data-tilt data-reveal data-reveal-delay="140">
      <div className="hero-signal hero-signal--top" aria-hidden="true">
        <Accessibility className="h-4 w-4" /> Accessible by default
      </div>
      <div className="hero-signal hero-signal--bottom" aria-hidden="true">
        <Component className="h-4 w-4" /> Component-driven
      </div>

      <div className="hero-workbench">
        <div className="workbench-topbar">
          <div className="flex gap-1.5" aria-hidden="true"><span /><span /><span /></div>
          <p>responsive-preview.tsx</p>
          <span className="workbench-status"><i aria-hidden="true" /> Live component</span>
        </div>

        <div className="code-panel" aria-label="Code showing Royian's frontend priorities">
          <p><span className="code-line">01</span><span className="code-purple">const</span> experience = {'{'}</p>
          <p><span className="code-line">02</span>&nbsp;&nbsp;responsive: <span className="code-purple">true</span>,</p>
          <p><span className="code-line">03</span>&nbsp;&nbsp;accessible: <span className="code-purple">true</span>,</p>
          <p><span className="code-line">04</span>&nbsp;&nbsp;details: <span className="code-pink">&quot;intentional&quot;</span>,</p>
          <p><span className="code-line">05</span>{'}'};<span className="code-cursor" aria-hidden="true" /></p>
        </div>

        <div className="workbench-controls">
          <div>
            <p>Responsive preview</p>
            <span>{activeMode.detail}</span>
          </div>
          <div className="device-switcher" role="group" aria-label="Preview viewport">
            {deviceModes.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                className={mode === id ? "is-active" : ""}
                aria-label={`${label} preview`}
                aria-pressed={mode === id}
                onClick={() => setMode(id)}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="workbench-stage" data-mode={mode}>
          <div className="workbench-device">
            <div className="workbench-preview">
              <div className="preview-sidebar" aria-hidden="true">
                <span className="active" /><span /><span /><span />
              </div>
              <div className="preview-content">
                <div className="flex items-center justify-between gap-3">
                  <div><p className="preview-label">Frontend system</p><h2>Built for real use.</h2></div>
                  <div className="preview-score">A11Y</div>
                </div>
                <div className="preview-kpis" aria-hidden="true">
                  <span><b>Responsive</b><i>Every viewport</i></span>
                  <span><b>Reusable</b><i>Clear components</i></span>
                </div>
                <div className="preview-bars" aria-hidden="true"><span /><span /><span /></div>
                <div className="preview-cards" aria-hidden="true"><span /><span /><span /></div>
              </div>
            </div>
          </div>
        </div>

        <div className="workbench-footer">
          <span><Code2 className="h-4 w-4" aria-hidden="true" /> React · Next.js · Angular</span>
          <span><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Production-minded UI</span>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">{activeMode.label} preview selected</span>
    </div>
  );
}
