import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useAuth } from "@platform-demo/auth";
import { Button, Card } from "@platform-demo/ui";
import {
  TENANT_BORROWER_ROUTES,
  TENANT_UNDERWRITER_ROUTES,
  APPLICATION_STATUS_FLOW,
} from "@platform-demo/tenant-config";
import type { TenantId } from "@platform-demo/tenant-config";
import type { ManifestApp } from "@platform-demo/shell-config";
import { BorrowerApp } from "borrower";
import { UnderwriterApp } from "underwriter";
import { usePlatform } from "./context/PlatformContext";
import { LoginPage } from "./pages/LoginPage";

/** Shell: base config from JSON, access from manifest (JSON after login). Nav and routes only for allowed apps. */
function ShellLayout() {
  const { user, logout } = useAuth();
  const { baseConfig, accessManifest, clearManifest } = usePlatform();

  if (!user) {
    return <LoginPage />;
  }

  if (!accessManifest) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">No access manifest. Please log in again.</p>
      </div>
    );
  }

  const tenantId = accessManifest.tenantId as TenantId;
  const themeClass = accessManifest.theme ? `theme-${accessManifest.theme}` : "theme-bank";
  const allowedApps: ManifestApp[] = (baseConfig?.apps ?? []).filter((app: ManifestApp) =>
    accessManifest.allowedAppIds.includes(app.id)
  );

  const borrowerConfig = accessManifest.allowedAppIds.includes("borrower")
    ? {
        tenantId: accessManifest.tenantId,
        tenantName: accessManifest.tenantName,
        theme: accessManifest.theme,
        routes: TENANT_BORROWER_ROUTES[tenantId] ?? [],
        statusFlow: APPLICATION_STATUS_FLOW[tenantId] ?? [],
      }
    : null;

  const underwriterConfig = accessManifest.allowedAppIds.includes("underwriter")
    ? {
        tenantId: accessManifest.tenantId,
        tenantName: accessManifest.tenantName,
        theme: accessManifest.theme,
        routes: TENANT_UNDERWRITER_ROUTES[tenantId] ?? [],
      }
    : null;

  const handleLogout = () => {
    clearManifest();
    logout();
  };

  return (
    <div className={`min-h-screen flex flex-col ${themeClass}`} data-theme={accessManifest.theme}>
      <header className="shell-header border-b px-6 py-4 shadow-md">
        <div className="flex items-center justify-between">
          <nav className="flex items-center gap-6">
            <Link to="/">Home</Link>
            {allowedApps.map((app: ManifestApp) => (
              <Link key={app.id} to={app.routePrefix}>
                {app.name}
              </Link>
            ))}
            <Link to="/config">Config</Link>
          </nav>
          <div className="flex items-center gap-4">
            <span className="shell-tenant-badge rounded-full px-3 py-1 text-sm font-medium">
              {accessManifest.tenantName}
            </span>
            <span className="opacity-90">{user.name}</span>
            <Button variant="outline" className="rounded-md px-3 py-1 text-sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<HomePage allowedApps={allowedApps} />} />
          <Route path="/config" element={<ConfigPage accessManifest={accessManifest} />} />
          {accessManifest.allowedAppIds.includes("borrower") && (
            <Route
              path="/borrower/*"
              element={borrowerConfig ? <BorrowerApp config={borrowerConfig} /> : <Navigate to="/" replace />}
            />
          )}
          {accessManifest.allowedAppIds.includes("underwriter") && (
            <Route
              path="/underwriter/*"
              element={
                underwriterConfig ? (
                  <UnderwriterApp config={underwriterConfig} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
          )}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function HomePage({ allowedApps }: { allowedApps: ManifestApp[] }) {
  const { accessManifest } = usePlatform();
  if (!accessManifest) return null;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Platform Shell</h1>
        <p className="mt-1 text-gray-600">
          Tenant: <strong>{accessManifest.tenantName}</strong> (theme: {accessManifest.theme}). Access from
          manifest.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {allowedApps.map((app) => (
          <Card
            key={app.id}
            title={app.name}
            className="card-accent border-l-4 border-gray-200"
          >
            <p className="mb-4 text-sm text-gray-600">Domain app: {app.routePrefix}</p>
            <Link to={app.routePrefix}>
              <Button className="btn-primary rounded-md px-4 py-2 text-sm font-medium">
                Open {app.name}
              </Button>
            </Link>
          </Card>
        ))}
        <Card title="Config" className="border-l-4 border-amber-400 border-gray-200">
          <p className="mb-4 text-sm text-gray-600">View tenant info from manifest.</p>
          <Link to="/config">
            <Button variant="outline" className="rounded-md px-4 py-2 text-sm font-medium">
              Open Config
            </Button>
          </Link>
        </Card>
      </div>
      <Card title="Shell: base config + manifest (JSON)">
        <ul className="space-y-2">
          <li className="rounded-md bg-gray-100 px-3 py-2">
            <strong>/</strong> — Home
          </li>
          <li className="rounded-md bg-gray-100 px-3 py-2">
            <strong>/config</strong> — Config
          </li>
          {allowedApps.map((app) => (
            <li key={app.id} className="rounded-md bg-gray-100 px-3 py-2">
              <strong>{app.routePrefix}/*</strong> — {app.name}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function ConfigPage({
  accessManifest,
}: {
  accessManifest: { tenantId: string; tenantName: string; theme: string };
}) {
  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Config</h1>
      <Card title="Tenant (from manifest)">
        <p className="mb-4 text-gray-600">
          Tenant and theme come from the manifest JSON loaded at login.
        </p>
        <p className="text-sm text-gray-500">
          Current: <strong>{accessManifest.tenantName}</strong> — theme:{" "}
          <strong>{accessManifest.theme}</strong> (id: {accessManifest.tenantId})
        </p>
      </Card>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ShellLayout />
    </BrowserRouter>
  );
}
