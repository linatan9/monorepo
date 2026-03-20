import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Shield, UserCog, Search, Edit, Trash2, Plus } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Input,
  Label,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Avatar,
  AvatarFallback,
} from "@origen-kit/ui";
import { PageHeader, SearchInput, ListRow } from "@origen-kit/patterns";

const meta: Meta = {
  title: "Examples/Admin Portal/Role Management",
  parameters: {
    docs: {
      description: {
        component:
          "Role management screen: role overview cards (Super Admin, Partner Manager, Support) with permissions and active user counts, search for admin users, and a list of admins with dropdown actions (Edit Role, Remove Admin). Includes an Add Admin User dialog with Name, Email, Role (Select) and a permissions preview. Built with Card, Button, Input, Label, Select, Dialog, DropdownMenu, Avatar from @origen-kit/ui; PageHeader, SearchInput, ListRow from @origen-kit/patterns; Lucide icons.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button, Input, Label, Dialog, DialogContent, DialogHeader, DialogTitle, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Avatar, AvatarFallback } from "@origen-kit/ui"
import { PageHeader, SearchInput, ListRow } from "@origen-kit/patterns"
import { Shield, UserCog, Search, Edit, Trash2, Plus } from "lucide-react"

export function Pattern() {
  const adminUsers = [
    { id: "ADM-001", name: "John Smith", email: "john.smith@lendistry.com", role: "Super Admin", joinedDate: "2024-01-15", lastActive: "2026-01-20" },
    { id: "ADM-002", name: "Sarah Johnson", email: "sarah.j@lendistry.com", role: "Partner Manager", joinedDate: "2024-03-22", lastActive: "2026-01-19" },
    { id: "ADM-003", name: "Mike Chen", email: "mike.c@lendistry.com", role: "Support", joinedDate: "2024-06-10", lastActive: "2026-01-20" },
    { id: "ADM-004", name: "Lisa Martinez", email: "lisa.m@lendistry.com", role: "Partner Manager", joinedDate: "2024-08-05", lastActive: "2026-01-18" },
  ]
  const rolePermissions = {
    "Super Admin": ["Full system access", "Manage all users", "System settings", "All modules", "Delete data"],
    "Partner Manager": ["Manage partners", "View applications", "View analytics", "Partner onboarding"],
    Support: ["View partners", "View applications", "Send messages", "Read-only access"],
  }
  const roleColors = {
    "Super Admin": "from-red-600 to-orange-600",
    "Partner Manager": "from-indigo-600 to-purple-600",
    Support: "from-emerald-600 to-teal-600",
  }

  const [searchTerm, setSearchTerm] = React.useState("")
  const [showAddAdmin, setShowAddAdmin] = React.useState(false)
  const [newAdmin, setNewAdmin] = React.useState({ name: "", email: "", role: "Support" })

  const filteredAdmins = adminUsers.filter(admin =>
    admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.role.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <div className="space-y-6">
        <PageHeader
          title="Role Management"
          description="Manage admin users and permissions."
          primaryAction={<><Plus className="w-5 h-5 mr-2" />Add Admin</>}
          onPrimaryAction={() => setShowAddAdmin(true)}
          primaryActionVariant="admin"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(rolePermissions).map(([role, permissions]) => (
            <Card key={role} variant="bordered">
              <CardHeader>
                <div className={\`w-12 h-12 bg-gradient-to-br \${roleColors[role]} rounded-xl flex items-center justify-center mb-2\`}>
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg">{role}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-foreground mb-2">Permissions:</p>
                  {permissions.map((perm, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      {perm}
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">Active Users</p>
                  <p className="text-2xl font-bold text-foreground">{adminUsers.filter(u => u.role === role).length}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <SearchInput
          icon={<Search />}
          placeholder="Search admin users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <Card variant="bordered">
          <CardHeader>
            <CardTitle>Admin Users</CardTitle>
          </CardHeader>
          <CardContent className="px-6 pt-4 pb-6">
            <div className="space-y-4">
              {filteredAdmins.map((admin) => (
                <ListRow key={admin.id}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Avatar className="rounded-lg">
                          <AvatarFallback className={\`bg-gradient-to-br \${roleColors[admin.role]} text-white font-bold rounded-lg\`}>
                            {admin.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-foreground">{admin.name}</h3>
                            <span className={\`px-3 py-1 bg-gradient-to-r \${roleColors[admin.role]} text-white rounded-lg text-xs font-bold\`}>{admin.role}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{admin.email}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                        <div>
                          <p className="text-xs text-muted-foreground">Admin ID</p>
                          <p className="font-semibold text-foreground">{admin.id}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Joined</p>
                          <p className="font-semibold text-foreground">{admin.joinedDate}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Last Active</p>
                          <p className="font-semibold text-foreground">{admin.lastActive}</p>
                        </div>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <UserCog className="w-5 h-5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Role
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Remove Admin
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </ListRow>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showAddAdmin} onOpenChange={setShowAddAdmin}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Admin User</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Name</Label>
              <Input placeholder="Enter full name" value={newAdmin.name} onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })} />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" placeholder="Enter email address" value={newAdmin.email} onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })} />
            </div>
            <div>
              <Label>Role</Label>
              <Select value={newAdmin.role} onValueChange={(value) => setNewAdmin({ ...newAdmin, role: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Super Admin">Super Admin</SelectItem>
                  <SelectItem value="Partner Manager">Partner Manager</SelectItem>
                  <SelectItem value="Support">Support</SelectItem>
                </SelectContent>
              </Select>
              <div className="mt-2 p-3 bg-muted rounded-lg border border-border">
                <p className="text-xs font-semibold text-foreground mb-1">Permissions:</p>
                <div className="space-y-1">
                  {rolePermissions[newAdmin.role].map((perm, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      {perm}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowAddAdmin(false)} className="flex-1">Cancel</Button>
              <Button variant="admin" onClick={() => { setShowAddAdmin(false); setNewAdmin({ name: "", email: "", role: "Support" }); }} className="flex-1">Add Admin</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}`,
  },
  render: function RoleManagement() {
    const adminUsers = [
      {
        id: "ADM-001",
        name: "John Smith",
        email: "john.smith@lendistry.com",
        role: "Super Admin",
        joinedDate: "2024-01-15",
        lastActive: "2026-01-20",
      },
      {
        id: "ADM-002",
        name: "Sarah Johnson",
        email: "sarah.j@lendistry.com",
        role: "Partner Manager",
        joinedDate: "2024-03-22",
        lastActive: "2026-01-19",
      },
      {
        id: "ADM-003",
        name: "Mike Chen",
        email: "mike.c@lendistry.com",
        role: "Support",
        joinedDate: "2024-06-10",
        lastActive: "2026-01-20",
      },
      {
        id: "ADM-004",
        name: "Lisa Martinez",
        email: "lisa.m@lendistry.com",
        role: "Partner Manager",
        joinedDate: "2024-08-05",
        lastActive: "2026-01-18",
      },
    ];
    const rolePermissions: Record<string, string[]> = {
      "Super Admin": [
        "Full system access",
        "Manage all users",
        "System settings",
        "All modules",
        "Delete data",
      ],
      "Partner Manager": [
        "Manage partners",
        "View applications",
        "View analytics",
        "Partner onboarding",
      ],
      Support: [
        "View partners",
        "View applications",
        "Send messages",
        "Read-only access",
      ],
    };
    const roleColors: Record<string, string> = {
      "Super Admin": "from-red-600 to-orange-600",
      "Partner Manager": "from-indigo-600 to-purple-600",
      Support: "from-emerald-600 to-teal-600",
    };

    const [searchTerm, setSearchTerm] = React.useState("");
    const [showAddAdmin, setShowAddAdmin] = React.useState(false);
    const [newAdmin, setNewAdmin] = React.useState({
      name: "",
      email: "",
      role: "Support",
    });

    const filteredAdmins = adminUsers.filter(
      (admin) =>
        admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.role.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    const handleAddAdmin = () => {
      setShowAddAdmin(false);
      setNewAdmin({ name: "", email: "", role: "Support" });
    };

    return (
      <>
        <div className="space-y-6">
          <PageHeader
            title="Role Management"
            description="Manage admin users and permissions."
            primaryAction={
              <>
                <Plus className="mr-2 h-5 w-5" />
                Add Admin
              </>
            }
            onPrimaryAction={() => setShowAddAdmin(true)}
            primaryActionVariant="admin"
          />

          {/* Role Overview */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {Object.entries(rolePermissions).map(([role, permissions]) => (
              <Card key={role} variant="bordered">
                <CardHeader>
                  <div
                    className={`h-12 w-12 bg-gradient-to-br ${roleColors[role]} mb-2 flex items-center justify-center rounded-xl`}
                  >
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{role}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-foreground mb-2 text-sm font-semibold">
                      Permissions:
                    </p>
                    {permissions.map((perm, idx) => (
                      <div
                        key={idx}
                        className="text-muted-foreground flex items-start gap-2 text-sm"
                      >
                        <span className="mt-0.5 text-emerald-600">✓</span>
                        {perm}
                      </div>
                    ))}
                  </div>
                  <div className="border-border mt-4 border-t pt-4">
                    <p className="text-muted-foreground text-xs">
                      Active Users
                    </p>
                    <p className="text-foreground text-2xl font-bold">
                      {adminUsers.filter((u) => u.role === role).length}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Search */}
          <SearchInput
            icon={<Search />}
            placeholder="Search admin users..."
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchTerm(e.target.value)
            }
          />

          {/* Admin Users List */}
          <Card variant="bordered">
            <CardHeader>
              <CardTitle>Admin Users</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 pt-4">
              <div className="space-y-4">
                {filteredAdmins.map((admin) => (
                  <ListRow key={admin.id}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="mb-2 flex items-center gap-3">
                          <Avatar className="rounded-lg">
                            <AvatarFallback
                              className={`bg-gradient-to-br ${roleColors[admin.role]} rounded-lg font-bold text-white`}
                            >
                              {admin.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-foreground font-bold">
                                {admin.name}
                              </h3>
                              <span
                                className={`bg-gradient-to-r px-3 py-1 ${roleColors[admin.role]} rounded-lg text-xs font-bold text-white`}
                              >
                                {admin.role}
                              </span>
                            </div>
                            <p className="text-muted-foreground text-sm">
                              {admin.email}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground text-xs">
                              Admin ID
                            </p>
                            <p className="text-foreground font-semibold">
                              {admin.id}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-xs">
                              Joined
                            </p>
                            <p className="text-foreground font-semibold">
                              {admin.joinedDate}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-xs">
                              Last Active
                            </p>
                            <p className="text-foreground font-semibold">
                              {admin.lastActive}
                            </p>
                          </div>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <UserCog className="h-5 w-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Role
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Remove Admin
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </ListRow>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Admin Dialog */}
        <Dialog open={showAddAdmin} onOpenChange={setShowAddAdmin}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Admin User</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  placeholder="Enter full name"
                  value={newAdmin.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNewAdmin({ ...newAdmin, name: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="Enter email address"
                  value={newAdmin.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNewAdmin({ ...newAdmin, email: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Role</Label>
                <Select
                  value={newAdmin.role}
                  onValueChange={(value) =>
                    setNewAdmin({ ...newAdmin, role: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Super Admin">Super Admin</SelectItem>
                    <SelectItem value="Partner Manager">
                      Partner Manager
                    </SelectItem>
                    <SelectItem value="Support">Support</SelectItem>
                  </SelectContent>
                </Select>
                <div className="bg-muted border-border mt-2 rounded-lg border p-3">
                  <p className="text-foreground mb-1 text-xs font-semibold">
                    Permissions:
                  </p>
                  <div className="space-y-1">
                    {rolePermissions[newAdmin.role].map((perm, idx) => (
                      <div
                        key={idx}
                        className="text-muted-foreground flex items-start gap-2 text-xs"
                      >
                        <span className="mt-0.5 text-emerald-600">✓</span>
                        {perm}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowAddAdmin(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="admin"
                  onClick={handleAddAdmin}
                  className="flex-1"
                >
                  Add Admin
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  },
};
