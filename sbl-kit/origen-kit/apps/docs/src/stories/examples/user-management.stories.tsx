import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Search, Trash2, Plus, Users } from "lucide-react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Avatar,
  AvatarFallback,
  Badge,
} from "@origen-kit/ui";
import {
  PageHeader,
  SearchInput,
  ListRow,
  EmptyState,
} from "@origen-kit/patterns";

const meta: Meta = {
  title: "Examples/Admin Portal/User Management",
  parameters: {
    docs: {
      description: {
        component:
          "User management screen: search, list of all users with avatar, name, email, role badge (Admin/User), and delete action. Create User dialog with Full Name, Email, Role (User/Admin), and optional Assign Partner. Built with Card, Button, Input, Label, Select, Dialog, Avatar, Badge from @origen-kit/ui; PageHeader, SearchInput, ListRow, EmptyState from @origen-kit/patterns; Lucide icons.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button, Input, Label, Dialog, DialogContent, DialogHeader, DialogTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Avatar, AvatarFallback, Badge } from "@origen-kit/ui"
import { PageHeader, SearchInput, ListRow, EmptyState } from "@origen-kit/patterns"
import { Search, Trash2, Plus, Users } from "lucide-react"

export function Pattern() {
  const users = [
    { id: "u1", full_name: "John Doe", email: "john@example.com", role: "user" },
    { id: "u2", full_name: "Jane Admin", email: "jane@example.com", role: "admin" },
    { id: "u3", full_name: "Bob Smith", email: "bob@example.com", role: "user" },
  ]
  const partners = [
    { id: "p1", name: "Partner A" },
    { id: "p2", name: "Partner B" },
  ]

  const [searchTerm, setSearchTerm] = React.useState("")
  const [showCreateModal, setShowCreateModal] = React.useState(false)
  const [formData, setFormData] = React.useState({ full_name: "", email: "", role: "user", partner_id: "none" })

  const filteredUsers = users.filter(u =>
    u.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.full_name?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <div className="space-y-6">
        <PageHeader
          title="User Management"
          description="Manage platform users and roles."
          primaryAction={<><Plus className="w-5 h-5 mr-2" />Create User</>}
          onPrimaryAction={() => setShowCreateModal(true)}
          primaryActionVariant="admin"
        />

        <SearchInput
          icon={<Search />}
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <Card variant="bordered">
          <CardHeader>
            <CardTitle>All Users ({filteredUsers.length})</CardTitle>
          </CardHeader>
          <CardContent className="px-6 pt-4 pb-6">
            <div className="space-y-4">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <ListRow key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <Avatar>
                        <AvatarFallback className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold">
                          {user.full_name?.charAt(0) || user.email?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-foreground">{user.full_name || "No Name"}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 ml-4">
                      <Badge variant={user.role === "admin" ? "destructive" : "secondary"} className="rounded-full">
                        {user.role === "admin" ? "Admin" : "User"}
                      </Badge>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </ListRow>
                ))
              ) : (
                <EmptyState icon={<Users />} message="No users found" />
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New User</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input placeholder="John Doe" value={formData.full_name} onChange={(e) => setFormData({ ...formData, full_name: e.target.value })} />
            </div>
            <div>
              <Label>Email Address</Label>
              <Input type="email" placeholder="user@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            </div>
            <div>
              <Label>Role</Label>
              <Select value={formData.role} onValueChange={(v) => setFormData({ ...formData, role: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Assign Partner (Optional)</Label>
              <Select value={formData.partner_id} onValueChange={(v) => setFormData({ ...formData, partner_id: v })}>
                <SelectTrigger><SelectValue placeholder="Select a partner..." /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {partners.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowCreateModal(false)} className="flex-1">Cancel</Button>
              <Button variant="admin" onClick={() => { setShowCreateModal(false); setFormData({ full_name: "", email: "", role: "user", partner_id: "none" }); }} className="flex-1">Create User</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}`,
  },
  render: function UserManagement() {
    const users = [
      {
        id: "u1",
        full_name: "John Doe",
        email: "john@example.com",
        role: "user" as const,
      },
      {
        id: "u2",
        full_name: "Jane Admin",
        email: "jane@example.com",
        role: "admin" as const,
      },
      {
        id: "u3",
        full_name: "Bob Smith",
        email: "bob@example.com",
        role: "user" as const,
      },
    ];
    const partners = [
      { id: "p1", name: "Partner A" },
      { id: "p2", name: "Partner B" },
    ];

    const [searchTerm, setSearchTerm] = React.useState("");
    const [showCreateModal, setShowCreateModal] = React.useState(false);
    const [formData, setFormData] = React.useState({
      full_name: "",
      email: "",
      role: "user",
      partner_id: "none",
    });

    const filteredUsers = users.filter(
      (u) =>
        u.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.full_name?.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    const handleCreateUser = () => {
      setShowCreateModal(false);
      setFormData({
        full_name: "",
        email: "",
        role: "user",
        partner_id: "none",
      });
    };

    return (
      <>
        <div className="space-y-6">
          <PageHeader
            title="User Management"
            description="Manage platform users and roles."
            primaryAction={
              <>
                <Plus className="mr-2 h-5 w-5" />
                Create User
              </>
            }
            onPrimaryAction={() => setShowCreateModal(true)}
            primaryActionVariant="admin"
          />

          <SearchInput
            icon={<Search />}
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchTerm(e.target.value)
            }
          />

          <Card variant="bordered">
            <CardHeader>
              <CardTitle>All Users ({filteredUsers.length})</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 pt-4">
              <div className="space-y-4">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <ListRow
                      key={user.id}
                      className="flex items-center justify-between"
                    >
                      <div className="flex flex-1 items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-gradient-to-br from-indigo-600 to-purple-600 font-bold text-white">
                            {user.full_name?.charAt(0) || user.email?.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-foreground font-semibold">
                            {user.full_name || "No Name"}
                          </p>
                          <p className="text-muted-foreground text-sm">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <div className="ml-4 flex items-center gap-3">
                        <Badge
                          variant={
                            user.role === "admin" ? "destructive" : "secondary"
                          }
                          className="rounded-full"
                        >
                          {user.role === "admin" ? "Admin" : "User"}
                        </Badge>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="text-destructive h-4 w-4" />
                        </Button>
                      </div>
                    </ListRow>
                  ))
                ) : (
                  <EmptyState icon={<Users />} message="No users found" />
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New User</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Full Name</Label>
                <Input
                  placeholder="John Doe"
                  value={formData.full_name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, full_name: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Email Address</Label>
                <Input
                  type="email"
                  placeholder="user@example.com"
                  value={formData.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Role</Label>
                <Select
                  value={formData.role}
                  onValueChange={(v) => setFormData({ ...formData, role: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">User</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Assign Partner (Optional)</Label>
                <Select
                  value={formData.partner_id}
                  onValueChange={(v) =>
                    setFormData({ ...formData, partner_id: v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a partner..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    {partners.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="admin"
                  onClick={handleCreateUser}
                  className="flex-1"
                >
                  Create User
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  },
};
