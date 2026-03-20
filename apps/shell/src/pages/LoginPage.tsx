import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@platform-demo/auth";
import { usePlatform, type ManifestKey } from "../context/PlatformContext";
import { Button, Card } from "@platform-demo/ui";

const MANIFEST_OPTIONS: { key: ManifestKey; label: string; description: string }[] = [
  { key: "tenant1", label: "Demo Bank (all apps)", description: "Borrower + Underwriter" },
  { key: "tenant2", label: "Credit Union (all apps)", description: "Borrower + Underwriter" },
  { key: "borrower-only", label: "Borrower only", description: "Restricted access" },
];

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { loadManifest } = usePlatform();
  const [name, setName] = useState("Demo User");
  const [manifestKey, setManifestKey] = useState<ManifestKey>("tenant1");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const manifest = await loadManifest(manifestKey);
      login({ id: manifestKey, name });
      const defaultPath = manifest.defaultAppId ? getRoutePrefixByAppId(manifest.defaultAppId) : "/";
      navigate(defaultPath);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load manifest");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <Card title="Platform login" className="w-full max-w-md">
        <p className="mb-4 text-sm text-gray-600">
          Choose a profile — manifest (access rights) is loaded from JSON instead of API.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Profile (manifest)</label>
            <div className="space-y-2">
              {MANIFEST_OPTIONS.map((opt) => (
                <label key={opt.key} className="flex cursor-pointer items-start gap-2 rounded-md border border-gray-200 p-3 hover:bg-gray-50">
                  <input
                    type="radio"
                    name="manifest"
                    value={opt.key}
                    checked={manifestKey === opt.key}
                    onChange={() => setManifestKey(opt.key)}
                    className="mt-1"
                  />
                  <div>
                    <span className="font-medium text-gray-900">{opt.label}</span>
                    <p className="text-xs text-gray-500">{opt.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" className="btn-primary w-full rounded-md px-4 py-2" disabled={loading}>
            {loading ? "Loading…" : "Log in"}
          </Button>
        </form>
      </Card>
    </div>
  );
}

function getRoutePrefixByAppId(appId: string): string {
  const map: Record<string, string> = { borrower: "/borrower", underwriter: "/underwriter" };
  return map[appId] ?? "/";
}
