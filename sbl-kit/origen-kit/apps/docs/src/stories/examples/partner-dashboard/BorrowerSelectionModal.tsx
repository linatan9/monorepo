import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Button,
  Input,
  Label,
} from "@origen-kit/ui";
import { Building2, Plus, UserPlus, Mail, Phone, Search } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ExistingClient = {
  id: number;
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  applications: number;
};

type NewBorrower = {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
};

type BorrowerSelectionModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const EXISTING_CLIENTS: ExistingClient[] = [
  {
    id: 1,
    businessName: "ABC Corporation",
    contactName: "John Smith",
    email: "john@abc.com",
    phone: "(555) 123-4567",
    applications: 2,
  },
  {
    id: 2,
    businessName: "XYZ Restaurant Group",
    contactName: "Maria Garcia",
    email: "maria@xyz.com",
    phone: "(555) 234-5678",
    applications: 1,
  },
  {
    id: 3,
    businessName: "123 Manufacturing Inc",
    contactName: "David Chen",
    email: "david@123mfg.com",
    phone: "(555) 345-6789",
    applications: 3,
  },
  {
    id: 4,
    businessName: "Tech Innovations LLC",
    contactName: "Sarah Johnson",
    email: "sarah@techinnovations.com",
    phone: "(555) 456-7890",
    applications: 1,
  },
  {
    id: 5,
    businessName: "Green Energy Solutions",
    contactName: "Michael Brown",
    email: "michael@greenenergy.com",
    phone: "(555) 567-8901",
    applications: 4,
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function BorrowerSelectionModal({
  isOpen,
  onClose,
}: BorrowerSelectionModalProps) {
  const [mode, setMode] = useState<"select" | "create">("select");
  const [searchTerm, setSearchTerm] = useState("");
  const [newBorrower, setNewBorrower] = useState<NewBorrower>({
    businessName: "",
    contactName: "",
    email: "",
    phone: "",
  });

  const filteredClients = EXISTING_CLIENTS.filter(
    (client) =>
      client.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleSelectClient = (client: ExistingClient) => {
    console.log("Selected client:", client);
    // In real app: navigate to application with selected client
    // navigate(`/Application?partnerId=PTR-2024-1925&borrowerId=${client.id}&borrowerName=${encodeURIComponent(client.businessName)}`);
    onClose();
  };

  const handleCreateAndStart = () => {
    if (!newBorrower.businessName || !newBorrower.email) return;

    console.log("Creating new borrower:", newBorrower);
    // In real app: create client first via API, then navigate to application
    // navigate(`/Application?partnerId=PTR-2024-1925&newBorrower=${encodeURIComponent(JSON.stringify(newBorrower))}`);
    onClose();
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
      // Reset state when closing
      setTimeout(() => {
        setMode("select");
        setSearchTerm("");
        setNewBorrower({
          businessName: "",
          contactName: "",
          email: "",
          phone: "",
        });
      }, 200);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Start New Application</DialogTitle>
          <DialogDescription>
            Select an existing client or create a new one to begin their
            application
          </DialogDescription>
        </DialogHeader>

        <div className="mb-4 flex items-center gap-2">
          <Button
            variant={mode === "select" ? "default" : "outline"}
            onClick={() => setMode("select")}
            style={
              mode === "select"
                ? {
                    background:
                      "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))",
                  }
                : undefined
            }
          >
            <Building2 className="mr-2 h-4 w-4" />
            Select Existing Client
          </Button>
          <Button
            variant={mode === "create" ? "default" : "outline"}
            onClick={() => setMode("create")}
            style={
              mode === "create"
                ? {
                    background:
                      "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))",
                  }
                : undefined
            }
          >
            <UserPlus className="mr-2 h-4 w-4" />
            Create New Client
          </Button>
        </div>

        {mode === "select" ? (
          <div className="space-y-4">
            <div className="relative">
              <Search className="text-muted-foreground absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform" />
              <Input
                placeholder="Search clients by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="max-h-96 space-y-2 overflow-y-auto">
              {filteredClients.map((client) => (
                <button
                  key={client.id}
                  onClick={() => handleSelectClient(client)}
                  className="bg-card border-border hover:border-primary/50 hover:bg-accent w-full rounded-lg border-2 p-4 text-left transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg font-bold text-white"
                      style={{
                        background:
                          "linear-gradient(to bottom right, hsl(var(--brand-from)), hsl(var(--brand-to)))",
                      }}
                    >
                      {client.businessName[0]}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-foreground mb-1 font-bold">
                        {client.businessName}
                      </h3>
                      <p className="text-muted-foreground mb-2 text-sm">
                        {client.contactName}
                      </p>
                      <div className="text-muted-foreground flex items-center gap-4 text-xs">
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {client.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {client.phone}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-muted-foreground text-xs">
                        Applications
                      </p>
                      <p className="text-primary text-xl font-bold">
                        {client.applications}
                      </p>
                    </div>
                  </div>
                </button>
              ))}

              {filteredClients.length === 0 && (
                <div className="py-8 text-center">
                  <Building2 className="text-muted-foreground/30 mx-auto mb-3 h-12 w-12" />
                  <p className="text-muted-foreground mb-2">No clients found</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setMode("create")}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Create New Client
                  </Button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-primary/10 border-primary/20 rounded-lg border p-4">
              <p className="text-foreground text-sm">
                <span className="font-semibold">Note:</span> The borrower will
                receive an email invitation to complete their application and
                provide additional details.
              </p>
            </div>

            <div>
              <Label htmlFor="businessName">Business Name *</Label>
              <Input
                id="businessName"
                placeholder="ABC Corporation"
                value={newBorrower.businessName}
                onChange={(e) =>
                  setNewBorrower({
                    ...newBorrower,
                    businessName: e.target.value,
                  })
                }
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="contactName">Contact Name *</Label>
              <Input
                id="contactName"
                placeholder="John Smith"
                value={newBorrower.contactName}
                onChange={(e) =>
                  setNewBorrower({
                    ...newBorrower,
                    contactName: e.target.value,
                  })
                }
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@abccorp.com"
                value={newBorrower.email}
                onChange={(e) =>
                  setNewBorrower({ ...newBorrower, email: e.target.value })
                }
                className="mt-1"
              />
              <p className="text-muted-foreground mt-1 text-xs">
                Invitation will be sent to this email
              </p>
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="(555) 123-4567"
                value={newBorrower.phone}
                onChange={(e) =>
                  setNewBorrower({ ...newBorrower, phone: e.target.value })
                }
                className="mt-1"
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setMode("select")}
                className="flex-1"
              >
                Back to Client List
              </Button>
              <Button
                onClick={handleCreateAndStart}
                disabled={!newBorrower.businessName || !newBorrower.email}
                className="flex-1"
                style={{
                  background:
                    "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))",
                }}
              >
                Create & Start Application
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
