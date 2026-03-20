export const partnerDashboardPlaygroundCode = `import React from "react"
import { Card, CardContent, CardHeader, CardTitle, Button, Badge, Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, Input, Label, Textarea } from "@origen-kit/ui"
import { TrendingUp, AlertCircle, ArrowUpRight, Plus, Phone, Mail, MessageSquare, Calendar, Building2, UserPlus, Search } from "lucide-react"

export function Pattern() {
  const [showBorrowerModal, setShowBorrowerModal] = React.useState(false)
  const [mode, setMode] = React.useState("select")
  const [searchTerm, setSearchTerm] = React.useState("")
  const [newBorrower, setNewBorrower] = React.useState({ businessName: "", contactName: "", email: "", phone: "" })
  const [showMessageModal, setShowMessageModal] = React.useState(false)
  const [message, setMessage] = React.useState("")

  const handleSendMessage = () => {
    console.log("Sending message:", message)
    setMessage("")
    setShowMessageModal(false)
  }

  const EXISTING_CLIENTS = [
    { id: 1, businessName: "ABC Corporation", contactName: "John Smith", email: "john@abc.com", phone: "(555) 123-4567", applications: 2 },
    { id: 2, businessName: "XYZ Restaurant Group", contactName: "Maria Garcia", email: "maria@xyz.com", phone: "(555) 234-5678", applications: 1 },
    { id: 3, businessName: "123 Manufacturing Inc", contactName: "David Chen", email: "david@123mfg.com", phone: "(555) 345-6789", applications: 3 },
  ]

  const filteredClients = EXISTING_CLIENTS.filter(client =>
    client.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  )
  
  const handleSelectClient = (client) => {
    console.log("Selected client:", client)
    setShowBorrowerModal(false)
  }
  
  const handleCreateAndStart = () => {
    if (!newBorrower.businessName || !newBorrower.email) return
    console.log("Creating new borrower:", newBorrower)
    setShowBorrowerModal(false)
  }
  

  const APPLICATIONS_DATA = [
    { id: "APP-001", business_name: "NextGen Fitness Centers", amount: 380000, status: "UNDER_REVIEW" },
    { id: "APP-002", business_name: "Urban Coffee Roasters", amount: 150000, status: "FUNDED" },
    { id: "APP-003", business_name: "Premium Logistics Inc", amount: 600000, status: "FUNDED" },
    { id: "APP-004", business_name: "Artisan Bakery Studio", amount: 120000, status: "DOCUMENTS" },
    { id: "APP-005", business_name: "Fashion Forward Boutique", amount: 200000, status: "NEW" },
    { id: "APP-006", business_name: "Mobile Mechanic Services", amount: 80000, status: "FUNDED" },
    { id: "APP-007", business_name: "Green Energy Solutions LLC", amount: 500000, status: "UNDER_REVIEW" },
    { id: "APP-008", business_name: "Boutique Hotel Group", amount: 800000, status: "APPROVED" },
    { id: "APP-009", business_name: "Sustainability Consulting", amount: 220000, status: "NEW" },
    { id: "APP-010", business_name: "Elite Staffing Solutions", amount: 300000, status: "FUNDED" },
    { id: "APP-011", business_name: "TechStart Innovations", amount: 250000, status: "DOCUMENTS" },
    { id: "APP-012", business_name: "Digital Marketing Agency", amount: 175000, status: "APPROVED" },
    { id: "APP-013", business_name: "AI Solutions Group", amount: 450000, status: "UNDER_REVIEW" },
    { id: "APP-014", business_name: "Acme Manufacturing Co.", amount: 350000, status: "NEW" },
    { id: "APP-015", business_name: "Premier Real Estate Investments", amount: 950000, status: "NEW" },
    { id: "APP-016", business_name: "Organic Farm Cooperative", amount: 280000, status: "DOCUMENTS" },
    { id: "APP-017", business_name: "BuildRight Construction", amount: 400000, status: "APPROVED" },
    { id: "APP-018", business_name: "HealthCare Plus Clinic", amount: 300000, status: "UNDER_REVIEW" },
    { id: "APP-019", business_name: "Cloud Integration Services", amount: 320000, status: "APPROVED" },
    { id: "APP-020", business_name: "Smart Home Automation Inc", amount: 420000, status: "UNDER_REVIEW" },
    { id: "APP-021", business_name: "Farm Equipment Supply", amount: 380000, status: "FUNDED" },
    { id: "APP-022", business_name: "Fitness Center Network", amount: 275000, status: "UNDER_REVIEW" },
    { id: "APP-023", business_name: "Smith Construction LLC", amount: 450000, status: "FUNDED" },
    { id: "APP-024", business_name: "Green Energy Corp", amount: 300000, status: "APPROVED" },
    { id: "APP-025", business_name: "Logistics Network Inc", amount: 520000, status: "FUNDED" },
    { id: "APP-026", business_name: "Hotel Management Group", amount: 750000, status: "FUNDED" },
    { id: "APP-027", business_name: "Healthcare Services Plus", amount: 275000, status: "UNDER_REVIEW" },
    { id: "APP-028", business_name: "123 Tech Solutions", amount: 175000, status: "UNDER_REVIEW" },
    { id: "APP-029", business_name: "Software Development Co", amount: 325000, status: "APPROVED" },
    { id: "APP-030", business_name: "Fashion Boutique Co", amount: 95000, status: "APPROVED" },
    { id: "APP-031", business_name: "Creative Agency Studio", amount: 180000, status: "NEW" },
    { id: "APP-032", business_name: "Real Estate Ventures", amount: 850000, status: "DOCUMENTS" },
    { id: "APP-033", business_name: "Print Media Solutions", amount: 160000, status: "DOCUMENTS" },
    { id: "APP-034", business_name: "Tech Innovators LLC", amount: 400000, status: "DOCUMENTS" },
    { id: "APP-035", business_name: "Consulting Group Pro", amount: 210000, status: "APPROVED" },
    { id: "APP-036", business_name: "Auto Repair Center", amount: 135000, status: "UNDER_REVIEW" },
    { id: "APP-037", business_name: "Bakery Delights", amount: 120000, status: "NEW" },
    { id: "APP-038", business_name: "XYZ Restaurant Group", amount: 150000, status: "DOCUMENTS" },
    { id: "APP-039", business_name: "ABC Manufacturing Inc", amount: 250000, status: "NEW" },
    { id: "APP-040", business_name: "Education Tech Platform", amount: 290000, status: "NEW" },
  ]

  const STATS_BY_STATUS = {
    NEW: APPLICATIONS_DATA.filter(a => a.status === "NEW").length,
    DOCUMENTS: APPLICATIONS_DATA.filter(a => a.status === "DOCUMENTS").length,
    UNDER_REVIEW: APPLICATIONS_DATA.filter(a => a.status === "UNDER_REVIEW").length,
    APPROVED: APPLICATIONS_DATA.filter(a => a.status === "APPROVED").length,
    FUNDED: APPLICATIONS_DATA.filter(a => a.status === "FUNDED").length,
  }

  const TOTAL_COMMISSIONS = APPLICATIONS_DATA
    .filter(a => a.status === "FUNDED")
    .reduce((sum, a) => sum + a.amount * 0.02, 0)

  const CONVERSION_RATE = APPLICATIONS_DATA.length > 0
    ? Math.round((STATS_BY_STATUS.FUNDED / APPLICATIONS_DATA.length) * 100)
    : 0

  const PERFORMANCE_STATS = [
    { label: "Applications", value: APPLICATIONS_DATA.length.toString(), bgClass: "bg-[hsl(var(--accent-dashboard-applications-bg))]", borderClass: "border-[hsl(var(--accent-dashboard-applications-border))]", textClass: "text-[hsl(var(--accent-dashboard-applications-text))]" },
    { label: "In Progress", value: (STATS_BY_STATUS.UNDER_REVIEW + STATS_BY_STATUS.DOCUMENTS).toString(), bgClass: "bg-[hsl(var(--accent-dashboard-progress-bg))]", borderClass: "border-[hsl(var(--accent-dashboard-progress-border))]", textClass: "text-[hsl(var(--accent-dashboard-progress-text))]" },
    { label: "Approved", value: STATS_BY_STATUS.APPROVED.toString(), bgClass: "bg-[hsl(var(--accent-dashboard-approved-bg))]", borderClass: "border-[hsl(var(--accent-dashboard-approved-border))]", textClass: "text-[hsl(var(--accent-dashboard-approved-text))]" },
    { label: "Funded", value: STATS_BY_STATUS.FUNDED.toString(), bgClass: "bg-[hsl(var(--accent-dashboard-funded-bg))]", borderClass: "border-[hsl(var(--accent-dashboard-funded-border))]", textClass: "text-[hsl(var(--accent-dashboard-funded-text))]" },
    { label: "Commissions", value: \`$\${(TOTAL_COMMISSIONS / 1000).toFixed(1)}K\`, subtext: "earned", bgClass: "bg-[hsl(var(--accent-dashboard-commissions-bg))]", borderClass: "border-[hsl(var(--accent-dashboard-commissions-border))]", textClass: "text-[hsl(var(--accent-dashboard-commissions-text))]" },
    { label: "Conversion", value: \`\${CONVERSION_RATE}%\`, change: \`+\${CONVERSION_RATE}%\`, bgClass: "bg-[hsl(var(--accent-dashboard-conversion-bg))]", borderClass: "border-[hsl(var(--accent-dashboard-conversion-border))]", textClass: "text-[hsl(var(--accent-dashboard-conversion-text))]" },
  ]

  const PIPELINE_STAGES = [
    { stage: "NEW", count: STATS_BY_STATUS.NEW, applications: APPLICATIONS_DATA.filter(a => a.status === "NEW").slice(0, 1).map(a => ({ name: a.business_name, amount: a.amount })) },
    { stage: "DOCUMENTS", count: STATS_BY_STATUS.DOCUMENTS, applications: APPLICATIONS_DATA.filter(a => a.status === "DOCUMENTS").slice(0, 1).map(a => ({ name: a.business_name, amount: a.amount })) },
    { stage: "REVIEW", count: STATS_BY_STATUS.UNDER_REVIEW, applications: APPLICATIONS_DATA.filter(a => a.status === "UNDER_REVIEW").slice(0, 1).map(a => ({ name: a.business_name, amount: a.amount })) },
    { stage: "APPROVED", count: STATS_BY_STATUS.APPROVED, applications: APPLICATIONS_DATA.filter(a => a.status === "APPROVED").slice(0, 1).map(a => ({ name: a.business_name, amount: a.amount })) },
    { stage: "FUNDED", count: STATS_BY_STATUS.FUNDED, applications: APPLICATIONS_DATA.filter(a => a.status === "FUNDED").slice(0, 1).map(a => ({ name: a.business_name, amount: a.amount })) },
  ]

  const ACTION_ITEMS = [
    { id: 1, priority: "critical", borrower: "Artisan Bakery Studio", description: "Documents pending review", daysLeft: 2 },
    { id: 2, priority: "high", borrower: "Fashion Forward Boutique", description: "Additional info required", daysLeft: 3 },
    { id: 3, priority: "medium", borrower: "NextGen Fitness Centers", description: "Review financial docs", daysLeft: 5 },
    { id: 4, priority: "medium", borrower: "Green Energy Solutions LLC", description: "Complete application", daysLeft: 7 },
  ]

  const ADVISOR = {
    name: "Sarah Mitchell",
    title: "Senior Partner Success Manager",
    email: "sarah.mitchell@lendistry.com",
    phone: "(555) 789-0123",
    avatar: "SM",
    availability: "Mon-Fri, 9AM-6PM PST",
    responseTime: "Within 2 hours",
    specialties: ["SBA Loans", "Complex Deals", "Partner Training"],
  }

  const getPriorityConfig = (priority) => {
    const configs = {
      critical: { classes: "bg-red-100 text-red-700 border-red-300", label: "Critical" },
      high: { classes: "bg-orange-100 text-orange-700 border-orange-300", label: "High" },
      medium: { classes: "bg-amber-100 text-amber-700 border-amber-300", label: "Medium" },
      low: { classes: "bg-slate-100 text-slate-700 border-slate-300", label: "Low" },
    }
    return configs[priority] || configs.medium
  }

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(amount)

  return (
    <>
    <div className="space-y-6">
      {/* Performance Stats */}
      <Card className="border-2 border-[hsl(var(--accent-dashboard-performance-border))]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[hsl(var(--accent-dashboard-performance-foreground))]" />
            Performance This Month
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-3">
            {PERFORMANCE_STATS.map((stat, i) => (
              <div key={i} className={\`p-3 rounded-lg border \${stat.bgClass} \${stat.borderClass}\`}>
                <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                <p className={\`text-2xl font-bold \${stat.textClass}\`}>{stat.value}</p>
                {stat.subtext && <p className="text-xs text-muted-foreground">{stat.subtext}</p>}
                {stat.change && (
                  <div className="flex items-center gap-1 text-[hsl(var(--accent-dashboard-performance-foreground))] text-xs">
                    <ArrowUpRight className="w-3 h-3" />
                    <span>{stat.change}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Pipeline Overview */}
      <Card className="border-2 border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Pipeline Overview</CardTitle>
            <Button onClick={() => setShowBorrowerModal(true)} style={{ background: "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))" }}>
              <Plus className="w-4 h-4 mr-2" />
              New Application
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-4">
            {PIPELINE_STAGES.map((stage, i) => (
              <div key={i} className="space-y-3">
                <div className="text-center p-3 bg-muted rounded-lg border-2 border-border">
                  <p className="font-bold text-foreground">{stage.stage}</p>
                  <p className="text-2xl font-bold text-primary">{stage.count}</p>
                </div>
                {stage.applications.map((app, j) => (
                  <div
                    key={j}
                    className="p-3 bg-card rounded-lg border-2 border-border hover:border-primary/30 transition-all cursor-pointer"
                  >
                    <p className="font-bold text-sm text-foreground mb-1">{app.name}</p>
                    <p className="text-xs text-muted-foreground">{formatCurrency(app.amount)}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Items */}
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-primary" />
              Action Items
            </CardTitle>
            <Badge variant="destructive" className="rounded-full">
              {ACTION_ITEMS.length}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {ACTION_ITEMS.map((item) => {
              const config = getPriorityConfig(item.priority)
              return (
                <div key={item.id} className={\`p-4 rounded-lg border-2 \${config.classes}\`}>
                  <div className="mb-2">
                    <p className="font-bold text-sm mb-1">{item.borrower}</p>
                    <p className="text-xs mb-2">{item.description}</p>
                    <Badge variant="secondary" className="rounded text-xs">
                      {item.daysLeft}d
                    </Badge>
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-2">
                    Take Action
                  </Button>
                </div>
              )
            })}
          </div>
          <Button className="w-full mt-4" style={{ background: "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))" }}>
            View All Action Items
          </Button>
        </CardContent>
      </Card>

      {/* Advisor Contact */}
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Your Partner Advisor</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0" style={{ background: "linear-gradient(to bottom right, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))" }}>
              {ADVISOR.avatar}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground text-lg">{ADVISOR.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{ADVISOR.title}</p>
              <div className="flex flex-wrap gap-2">
                {ADVISOR.specialties.map((specialty, i) => (
                  <Badge key={i} variant="secondary" className="rounded-full text-xs">
                    {specialty}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-primary hover:underline cursor-pointer">{ADVISOR.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span className="text-primary hover:underline cursor-pointer">{ADVISOR.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{ADVISOR.availability}</span>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 mb-4">
            <p className="text-sm text-emerald-900">
              <span className="font-semibold">Avg Response Time:</span> {ADVISOR.responseTime}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full"
              onClick={() => window.location.href = \`tel:\${ADVISOR.phone}\`}
            >
              <Phone className="w-4 h-4 mr-2" />
              Call
            </Button>
            <Button 
              size="sm" 
              className="w-full" 
              style={{ background: "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))" }}
              onClick={() => setShowMessageModal(true)}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Message
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>

    <Dialog open={showBorrowerModal} onOpenChange={setShowBorrowerModal}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Start New Application</DialogTitle>
          <DialogDescription>
            Select an existing client or create a new one to begin their application
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-2 mb-4">
          <Button
            variant={mode === "select" ? "default" : "outline"}
            onClick={() => setMode("select")}
            style={mode === "select" ? { background: "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))" } : undefined}
          >
            <Building2 className="w-4 h-4 mr-2" />
            Select Existing Client
          </Button>
          <Button
            variant={mode === "create" ? "default" : "outline"}
            onClick={() => setMode("create")}
            style={mode === "create" ? { background: "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))" } : undefined}
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Create New Client
          </Button>
        </div>

        {mode === "select" ? (
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search clients by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredClients.map((client) => (
                <button
                  key={client.id}
                  onClick={() => handleSelectClient(client)}
                  className="w-full p-4 bg-card rounded-lg border-2 border-border hover:border-primary/50 hover:bg-accent transition-all text-left"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0"
                      style={{ background: "linear-gradient(to bottom right, hsl(var(--brand-from)), hsl(var(--brand-to)))" }}
                    >
                      {client.businessName[0]}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-foreground mb-1">{client.businessName}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{client.contactName}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {client.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {client.phone}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Applications</p>
                      <p className="text-xl font-bold text-primary">{client.applications}</p>
                    </div>
                  </div>
                </button>
              ))}

              {filteredClients.length === 0 && (
                <div className="text-center py-8">
                  <Building2 className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="text-muted-foreground mb-2">No clients found</p>
                  <Button variant="outline" size="sm" onClick={() => setMode("create")}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Client
                  </Button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm text-foreground">
                <span className="font-semibold">Note:</span> The borrower will receive an email invitation to complete their application and provide additional details.
              </p>
            </div>

            <div>
              <Label htmlFor="businessName">Business Name *</Label>
              <Input
                id="businessName"
                placeholder="ABC Corporation"
                value={newBorrower.businessName}
                onChange={(e) => setNewBorrower({ ...newBorrower, businessName: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="contactName">Contact Name *</Label>
              <Input
                id="contactName"
                placeholder="John Smith"
                value={newBorrower.contactName}
                onChange={(e) => setNewBorrower({ ...newBorrower, contactName: e.target.value })}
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
                onChange={(e) => setNewBorrower({ ...newBorrower, email: e.target.value })}
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-1">Invitation will be sent to this email</p>
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="(555) 123-4567"
                value={newBorrower.phone}
                onChange={(e) => setNewBorrower({ ...newBorrower, phone: e.target.value })}
                className="mt-1"
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button variant="outline" onClick={() => setMode("select")} className="flex-1">
                Back to Client List
              </Button>
              <Button
                onClick={handleCreateAndStart}
                disabled={!newBorrower.businessName || !newBorrower.email}
                className="flex-1"
                style={{ background: "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))" }}
              >
                Create & Start Application
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>

    <Dialog open={showMessageModal} onOpenChange={setShowMessageModal}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Message {ADVISOR.name}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
            <p className="text-sm text-foreground">
              Your advisor typically responds within {ADVISOR.responseTime.toLowerCase()}.
            </p>
          </div>
          <Textarea
            placeholder="Type your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={6}
            className="resize-none"
          />
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowMessageModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="flex-1"
              style={{ background: "linear-gradient(to right, hsl(var(--brand-from)), hsl(var(--brand-to)))" }}
            >
              Send Message
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
    </>
  )
}`;
