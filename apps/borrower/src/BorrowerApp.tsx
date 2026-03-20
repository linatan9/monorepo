import { Routes, Route, Link, useNavigate, useLocation, useParams } from "react-router-dom";
import { Button, Card } from "@platform-demo/ui";
import type { BorrowerAppConfig } from "@platform-demo/shell-config";

const BORROWER_BASE = "/borrower";

/** Borrower app: sub-routes live here. Config is passed from shell at mount — no direct access to tenant config. */
export function BorrowerApp({ config }: { config: BorrowerAppConfig }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { tenantId, tenantName, theme, routes, statusFlow } = config;
  const isBank = theme === "bank";
  const base = location.pathname.startsWith(BORROWER_BASE) ? BORROWER_BASE : "";

  return (
    <div className="space-y-6" data-theme={theme}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Borrower</h2>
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
      <nav className="flex flex-wrap gap-2 border-b border-gray-200 pb-2">
        {routes.map((r) => (
          <Link
            key={r.path}
            to={base ? r.path : r.path.replace(BORROWER_BASE, "") || "/"}
            className={`rounded px-3 py-1.5 text-sm font-medium ${
              location.pathname === r.path || (base === "" && (r.path === BORROWER_BASE ? "/" : r.path.replace(BORROWER_BASE, "")) === location.pathname)
                ? "bg-gray-200 text-gray-900"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {r.label}
          </Link>
        ))}
        <Link
          to={base ? `${base}/application` : "/application"}
          className={`rounded px-3 py-1.5 text-sm font-medium ${
            location.pathname.includes("/application") ? "bg-gray-200 text-gray-900" : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Application status
        </Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <div className="mb-6 grid gap-4 sm:grid-cols-2">
                <Card title="Applications" className="card-accent">
                  <p className="text-3xl font-bold text-gray-900">1</p>
                  <p className="text-sm text-gray-500">Active applications</p>
                </Card>
                <Card title="Loans" className="card-accent">
                  <p className="text-3xl font-bold text-gray-900">0</p>
                  <p className="text-sm text-gray-500">Your loans</p>
                </Card>
              </div>
              <Card title="Borrower Dashboard">
                <p className="mb-4 text-gray-600">
                  This tenant has <strong>{statusFlow.length} statuses</strong>. Open Application status to see each as a route.
                </p>
                <Button className="btn-primary" onClick={() => navigate(base ? (routes[1]?.path ?? base) : (routes[1]?.path?.replace(BORROWER_BASE, "") || "/"))}>
                  {routes[1]?.label ?? "Next"}
                </Button>
              </Card>
            </>
          }
        />
        <Route path="apply" element={<Card title="Apply (bank flow)">Application form — bank flow.</Card>} />
        <Route path="loans" element={<Card title="My loans">Loans list — bank flow.</Card>} />
        <Route path="start" element={<Card title="Start application (credit-union flow)">Start application.</Card>} />
        <Route path="products" element={<Card title="Products (credit-union flow)">Products.</Card>} />
        <Route path="application" element={<ApplicationStatusIndex statusFlow={statusFlow} base={base} />} />
        <Route path="application/status/:statusId" element={<ApplicationStatusRoute statusFlow={statusFlow} base={base} />} />
      </Routes>
    </div>
  );
}

function ApplicationStatusIndex({
  statusFlow,
  base,
}: {
  statusFlow: BorrowerAppConfig["statusFlow"];
  base: string;
}) {
  return (
    <Card title="Application status — choose a step (each is a route)">
      <p className="mb-4 text-sm text-gray-600">Each status is a separate route. Click to navigate.</p>
      <ul className="space-y-2">
        {statusFlow.map((step, i) => (
          <li key={step.id}>
            <Link
              to={base ? `${base}/application/status/${step.id}` : `/application/status/${step.id}`}
              className="block rounded-md border border-gray-200 bg-white px-4 py-3 hover:bg-gray-50"
            >
              <span className="font-medium text-gray-900">{i + 1}. {step.label}</span>
              {step.description && <span className="ml-2 text-sm text-gray-500">— {step.description}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function ApplicationStatusRoute({
  statusFlow,
  base,
}: {
  statusFlow: BorrowerAppConfig["statusFlow"];
  base: string;
}) {
  const { statusId } = useParams<{ statusId: string }>();
  const step = statusFlow.find((s) => s.id === statusId);
  const index = step ? statusFlow.indexOf(step) : -1;

  if (!step) {
    return (
      <Card title="Unknown status">
        <p className="text-gray-600">Status &quot;{statusId}&quot; not found for this tenant.</p>
      </Card>
    );
  }

  return (
    <Card title={`Status: ${step.label}`}>
      <p className="mb-2 text-sm text-gray-500">Step {index + 1} of {statusFlow.length}</p>
      <p className="mb-4 font-medium text-gray-900">{step.label}</p>
      {step.description && <p className="text-gray-600">{step.description}</p>}
      <p className="mt-4 text-xs text-gray-400">Route: {base || ""}/application/status/{step.id}</p>
    </Card>
  );
}
