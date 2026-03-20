import { Routes, Route, Link, useLocation } from "react-router-dom";
import { Card } from "@platform-demo/ui";
import type { UnderwriterAppConfig } from "@platform-demo/shell-config";

const UNDERWRITER_BASE = "/underwriter";

/** Underwriter app: sub-routes live here. Config is passed from shell at mount — no direct access to tenant config. */
export function UnderwriterApp({ config }: { config: UnderwriterAppConfig }) {
  const location = useLocation();
  const { tenantName, theme, routes } = config;
  const isBank = theme === "bank";
  const base = location.pathname.startsWith(UNDERWRITER_BASE) ? UNDERWRITER_BASE : "";

  const toPath = (p: string) => (base ? p : (p === UNDERWRITER_BASE ? "/" : p.replace(UNDERWRITER_BASE, "")));
  const isActive = (p: string) => location.pathname === toPath(p);

  return (
    <div className="space-y-6" data-theme={theme}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Underwriter</h2>
          <p className="text-gray-600">
            Tenant: <strong>{tenantName}</strong> — flow: {routes.map((r) => r.label).join(", ")}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${
            isBank ? "bg-slate-200 text-slate-800" : "bg-indigo-100 text-indigo-800"
          }`}
        >
          {theme}
        </span>
      </div>
      <nav className="flex gap-2 border-b border-gray-200 pb-2">
        {routes.map((r) => (
          <Link
            key={r.path}
            to={toPath(r.path)}
            className={`rounded px-3 py-1.5 text-sm font-medium ${
              isActive(r.path) ? "bg-gray-200 text-gray-900" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {r.label}
          </Link>
        ))}
      </nav>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card title="Queue" className="card-accent">
          <p className="text-3xl font-bold text-gray-900">0</p>
          <p className="text-sm text-gray-500">Pending in queue</p>
        </Card>
        <Card title="My cases" className="card-accent">
          <p className="text-3xl font-bold text-gray-900">0</p>
          <p className="text-sm text-gray-500">Assigned cases</p>
        </Card>
      </div>
      <Routes>
        <Route path="/" element={<Card title="Underwriter Dashboard">Flow: {routes.map((r) => r.label).join(" → ")}.</Card>} />
        <Route path="cases" element={<Card title="Cases (bank flow)">Cases — bank flow.</Card>} />
        <Route path="reports" element={<Card title="Reports (bank flow)">Reports — bank flow.</Card>} />
        <Route path="assignments" element={<Card title="Assignments (credit-union flow)">Assignments.</Card>} />
      </Routes>
    </div>
  );
}
