import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  UserPlus,
  Search,
  Shield,
  BarChart3,
  Users,
  Mail,
  Phone,
  Calendar,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  MoreVertical,
  DollarSign,
  Target,
  TrendingUp,
  Filter,
  Sparkles,
  Building2,
  Lightbulb,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Avatar,
  AvatarFallback,
  Badge,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@origen-kit/ui";
import {
  PageHeader,
  SearchInput,
  ListRow,
  StatCard,
  EmptyState,
  PartnerOnboarding,
  DEFAULT_PARTNER_TYPES_CONFIG,
} from "@origen-kit/patterns";

const meta: Meta = {
  title: "Examples/Admin Portal/Partner Management",
  parameters: {
    docs: {
      description: {
        component:
          "Partner management screen: stats (Total/Active Partners, Applications, Commissions), tabs (All Partners | Performance), search, list of partners with avatar, status/type badges, contact info, and dropdown actions. Add New Partner dialog. Built with Card, Button, Input, Label, Dialog, Select, Avatar, Badge, Tabs, DropdownMenu from @origen-kit/ui; PageHeader, SearchInput, ListRow, StatCard, EmptyState from @origen-kit/patterns; Lucide icons.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(amount);

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Avatar, AvatarFallback, Badge, Tabs, TabsList, TabsTrigger, TabsContent, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@origen-kit/ui"
import { PageHeader, SearchInput, ListRow, StatCard, EmptyState, PartnerOnboarding, DEFAULT_PARTNER_TYPES_CONFIG } from "@origen-kit/patterns"
import { UserPlus, Search, Shield, BarChart3, Users, Mail, Phone, Calendar, Edit, Trash2, CheckCircle, XCircle, MoreVertical, DollarSign, Target, TrendingUp, Sparkles, Filter, Building2, Lightbulb } from "lucide-react"

export function Pattern() {
  const formatCurrency = (amount) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(amount)
  const partnerTypesForOnboarding = React.useMemo(() => [
    { ...DEFAULT_PARTNER_TYPES_CONFIG[0], icon: <Building2 className="w-6 h-6 text-white" /> },
    { ...DEFAULT_PARTNER_TYPES_CONFIG[1], icon: <Users className="w-6 h-6 text-white" /> },
    { ...DEFAULT_PARTNER_TYPES_CONFIG[2], icon: <Target className="w-6 h-6 text-white" /> },
  ], [])
  const onboardingAiTips = {
    broker: { 0: "Loan brokers typically generate $50K-$150K in annual commissions.", basicInfo: "Upload a clear photo of your broker license. We accept JPG, PNG, or PDF formats.", _done: "Amazing work! You're all set up." },
    referral: { 0: "Referral partners can earn $1,000-$3,000 per successful loan.", basicInfo: "Complete your profile with industry focus and ideal client type. Complete profiles convert 3x better.", _done: "Amazing work! You're all set up." },
    advisor: { 0: "Financial advisors are our highest-value partners.", basicInfo: "Upload your CFP, CPA, or relevant credentials. This expedites your approval and increases client trust.", _done: "Amazing work! You're all set up." },
  }
  const partners = [
    { id: "PTR-001", name: "Sarah Chen", email: "sarah.chen@example.com", phone: "+1 (555) 123-4567", type: "Broker", status: "Active", joinedDate: "2025-11-15", totalApplications: 28, totalFunded: 22, commission: 45000 },
    { id: "PTR-002", name: "Mike Rodriguez", email: "mike.r@example.com", phone: "+1 (555) 234-5678", type: "Advisor", status: "Active", joinedDate: "2025-10-22", totalApplications: 24, totalFunded: 20, commission: 38000 },
    { id: "PTR-003", name: "Lisa Park", email: "lisa.park@example.com", phone: "+1 (555) 345-6789", type: "Broker", status: "Active", joinedDate: "2025-09-10", totalApplications: 22, totalFunded: 18, commission: 35000 },
    { id: "PTR-004", name: "David Kim", email: "david.kim@example.com", phone: "+1 (555) 456-7890", type: "Referral", status: "Pending", joinedDate: "2026-01-18", totalApplications: 2, totalFunded: 0, commission: 0 },
  ]
  const [searchTerm, setSearchTerm] = React.useState("")
  const [activeTab, setActiveTab] = React.useState("partners")
  const [showCreateDialog, setShowCreateDialog] = React.useState(false)
  const [perfSearchTerm, setPerfSearchTerm] = React.useState("")
  const [perfSortBy, setPerfSortBy] = React.useState("funded")

  const enrichedPartners = partners.map(p => ({ ...p, approvalRate: p.totalApplications > 0 ? Math.round((p.totalFunded / p.totalApplications) * 100) : 0 }))
  const perfFiltered = enrichedPartners
    .filter(p => p.name.toLowerCase().includes(perfSearchTerm.toLowerCase()) || p.id.toLowerCase().includes(perfSearchTerm.toLowerCase()))
    .sort((a, b) => { if (perfSortBy === "funded") return b.totalFunded - a.totalFunded; if (perfSortBy === "approved") return b.approvalRate - a.approvalRate; return b.commission - a.commission })

  const filteredPartners = partners.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  )
  const totalCommission = partners.reduce((sum, p) => sum + p.commission, 0)
  const totalApplications = partners.reduce((sum, p) => sum + p.totalApplications, 0)
  const activeCount = partners.filter(p => p.status === "Active").length

  return (
    <>
      <div className="space-y-6">
        <PageHeader
          title="Partner Management"
          description="Manage and onboard partner network."
          primaryAction={<><UserPlus className="w-5 h-5 mr-2" />Add New Partner</>}
          onPrimaryAction={() => setShowCreateDialog(true)}
          primaryActionVariant="partner"
        />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="partners" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />All Partners
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />Performance Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="partners" className="mt-6 space-y-6">
            <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
              <StatCard label="Total Partners" value={partners.length} className="border-border" valueClassName="text-foreground" />
              <StatCard label="Active Partners" value={activeCount} className="border-border" valueClassName="text-emerald-600" />
              <StatCard label="Total Applications" value={totalApplications} className="border-border" valueClassName="text-indigo-600" />
              <StatCard label="Total Commissions" value={formatCurrency(totalCommission)} className="border-border" valueClassName="text-purple-600" />
            </div>

            <SearchInput icon={<Search />} placeholder="Search partners by name, email, or ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

            <Card variant="bordered">
              <CardHeader>
                <CardTitle>All Partners</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pt-4 pb-6">
                <div className="space-y-4">
                  {filteredPartners.length > 0 ? (
                    filteredPartners.map((partner) => (
                      <ListRow key={partner.id} className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Avatar className="rounded-lg">
                              <AvatarFallback className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold rounded-lg">
                                {partner.name.split(" ").map(n => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-bold text-foreground">{partner.name}</h3>
                                <Badge className={partner.status === "Active" ? "rounded-full bg-emerald-100 text-emerald-700 border-0" : "rounded-full bg-amber-100 text-amber-700 border-0"}>{partner.status}</Badge>
                                <Badge variant="secondary" className="rounded-full">{partner.type}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{partner.id}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-2"><Mail className="w-4 h-4" />{partner.email}</span>
                            <span className="flex items-center gap-2"><Phone className="w-4 h-4" />{partner.phone}</span>
                            <span className="flex items-center gap-2"><Calendar className="w-4 h-4" />Joined {partner.joinedDate}</span>
                            <span className="flex items-center gap-2"><Shield className="w-4 h-4" />{partner.totalFunded}/{partner.totalApplications} funded</span>
                          </div>
                          <div className="flex items-center gap-4 mt-3">
                            <div><p className="text-xs text-muted-foreground">Total Applications</p><p className="text-sm font-bold text-foreground">{partner.totalApplications}</p></div>
                            <div><p className="text-xs text-muted-foreground">Total Funded</p><p className="text-sm font-bold text-emerald-600">{partner.totalFunded}</p></div>
                            <div><p className="text-xs text-muted-foreground">Total Commissions</p><p className="text-sm font-bold text-foreground">{formatCurrency(partner.commission)}</p></div>
                          </div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="w-5 h-5" /></Button></DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem><BarChart3 className="w-4 h-4 mr-2" />View Performance</DropdownMenuItem>
                            <DropdownMenuItem><Edit className="w-4 h-4 mr-2" />Edit Partner</DropdownMenuItem>
                            <DropdownMenuItem><Mail className="w-4 h-4 mr-2" />Send Message</DropdownMenuItem>
                            {partner.status === "Pending" && <DropdownMenuItem><CheckCircle className="w-4 h-4 mr-2" />Approve Partner</DropdownMenuItem>}
                            {partner.status === "Active" && <DropdownMenuItem><XCircle className="w-4 h-4 mr-2" />Deactivate</DropdownMenuItem>}
                            <DropdownMenuItem className="text-destructive"><Trash2 className="w-4 h-4 mr-2" />Delete Partner</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </ListRow>
                    ))
                  ) : (
                    <EmptyState icon={<Users />} message="No partners found" />
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="performance" className="mt-6 space-y-6">
            <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
              <StatCard label="Avg Approval Rate" value="61%" icon={<Target />} iconBackgroundStyle="linear-gradient(to bottom right, #2563eb, #4f46e5)" className="border-border" />
              <StatCard label="Total Funded Volume" value="$9.0M" icon={<DollarSign />} iconBackgroundStyle="linear-gradient(to bottom right, #059669, #0d9488)" className="border-border" />
              <StatCard label="Top Performer" value="Sarah Chen" icon={<TrendingUp />} iconBackgroundStyle="linear-gradient(to bottom right, #7c3aed, #db2777)" className="border-border" />
            </div>
            <Card variant="bordered">
              <CardHeader>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <CardTitle>Partner Performance Metrics</CardTitle>
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-muted-foreground" />
                    <Select value={perfSortBy} onValueChange={setPerfSortBy}>
                      <SelectTrigger className="w-[180px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="funded">Sort by Funded</SelectItem>
                        <SelectItem value="approved">Sort by Approval Rate</SelectItem>
                        <SelectItem value="commission">Sort by Commission</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <SearchInput icon={<Search />} placeholder="Search partners..." value={perfSearchTerm} onChange={(e) => setPerfSearchTerm(e.target.value)} />
                </div>
                <div className="overflow-x-auto rounded-md border border-border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Partner</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-center">Applications</TableHead>
                        <TableHead className="text-center">Funded</TableHead>
                        <TableHead className="text-center">Approval Rate</TableHead>
                        <TableHead className="text-right">Total Commissions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {perfFiltered.map((partner) => (
                        <TableRow key={partner.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8 rounded-lg">
                                <AvatarFallback className="bg-gradient-to-br from-indigo-600 to-purple-600 text-xs text-white font-bold rounded-lg">
                                  {partner.name.split(" ").map(n => n[0]).join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold text-foreground">{partner.name}</p>
                                <p className="text-xs text-muted-foreground">{partner.id}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell><Badge variant="secondary" className="capitalize">{partner.type}</Badge></TableCell>
                          <TableCell className="text-center font-semibold">{partner.totalApplications}</TableCell>
                          <TableCell className="text-center">
                            <span className={partner.totalFunded > 0 ? "font-semibold text-emerald-600" : "font-semibold text-foreground"}>{partner.totalFunded}</span>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <div className="h-2 w-24 rounded-full bg-muted overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all" style={{ width: partner.approvalRate + "%" }} />
                              </div>
                              <span className="min-w-[2.5rem] font-semibold text-foreground">{partner.approvalRate}%</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className={partner.commission > 0 ? "font-semibold text-purple-600" : "font-semibold text-foreground"}>{formatCurrency(partner.commission)}</span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                {perfFiltered.length === 0 && <EmptyState icon={<Users />} message="No partners found" />}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <PartnerOnboarding
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        onComplete={() => {}}
        partnerTypes={partnerTypesForOnboarding}
        headerIcon={<Sparkles className="w-6 h-6" />}
        tipIcon={<Lightbulb className="w-5 h-5" />}
        aiTips={onboardingAiTips}
        onWatchGuide={() => {}}
      />
    </>
  )
}`,
  },
  render: function PartnerManagement() {
    const partners = [
      {
        id: "PTR-001",
        name: "Sarah Chen",
        email: "sarah.chen@example.com",
        phone: "+1 (555) 123-4567",
        type: "Broker",
        status: "Active" as const,
        joinedDate: "2025-11-15",
        totalApplications: 28,
        totalFunded: 22,
        commission: 45000,
      },
      {
        id: "PTR-002",
        name: "Mike Rodriguez",
        email: "mike.r@example.com",
        phone: "+1 (555) 234-5678",
        type: "Advisor",
        status: "Active" as const,
        joinedDate: "2025-10-22",
        totalApplications: 24,
        totalFunded: 20,
        commission: 38000,
      },
      {
        id: "PTR-003",
        name: "Lisa Park",
        email: "lisa.park@example.com",
        phone: "+1 (555) 345-6789",
        type: "Broker",
        status: "Active" as const,
        joinedDate: "2025-09-10",
        totalApplications: 22,
        totalFunded: 18,
        commission: 35000,
      },
      {
        id: "PTR-004",
        name: "David Kim",
        email: "david.kim@example.com",
        phone: "+1 (555) 456-7890",
        type: "Referral",
        status: "Pending" as const,
        joinedDate: "2026-01-18",
        totalApplications: 2,
        totalFunded: 0,
        commission: 0,
      },
    ];

    const [searchTerm, setSearchTerm] = React.useState("");
    const [activeTab, setActiveTab] = React.useState("partners");
    const [showCreateDialog, setShowCreateDialog] = React.useState(false);
    const [perfSearchTerm, setPerfSearchTerm] = React.useState("");
    const [perfSortBy, setPerfSortBy] = React.useState("funded");

    const partnerTypesForOnboarding = React.useMemo(
      () => [
        {
          ...DEFAULT_PARTNER_TYPES_CONFIG[0],
          icon: <Building2 className="h-6 w-6 text-white" />,
        },
        {
          ...DEFAULT_PARTNER_TYPES_CONFIG[1],
          icon: <Users className="h-6 w-6 text-white" />,
        },
        {
          ...DEFAULT_PARTNER_TYPES_CONFIG[2],
          icon: <Target className="h-6 w-6 text-white" />,
        },
      ],
      [],
    );

    const onboardingAiTips: Record<string, Record<string, string>> = {
      broker: {
        0: "Loan brokers typically generate $50K-$150K in annual commissions. Let's get you set up to succeed!",
        basicInfo:
          "Upload a clear photo of your broker license. We accept JPG, PNG, or PDF formats.",
        license:
          "Upload a clear photo of your broker license. We accept JPG, PNG, or PDF formats.",
        ein: "Your EIN helps us process payments faster. This usually takes less than 2 minutes.",
        banking:
          "Direct deposit ensures you receive commissions within 48 hours of loan funding.",
        training:
          "Our top brokers complete this training. You'll learn product matching and how to close faster.",
        agreement:
          "This agreement protects both parties and outlines your commission structure.",
        products:
          "Knowing all 5 loan products helps you match clients faster and increases your close rate.",
        _done: "Amazing work! You're all set up and ready to start earning.",
      },
      referral: {
        0: "Referral partners can earn $1,000-$3,000 per successful loan with minimal effort.",
        basicInfo:
          "Complete your profile with industry focus and ideal client type. Complete profiles convert 3x better.",
        profile:
          "Complete profiles convert 3x better. Include your industry focus and ideal client type.",
        banking:
          "Set up banking now to get paid when your first referral funds. It takes just 3 minutes!",
        training:
          "Quick 15-minute video covers how to refer, what documents help, and how commissions work.",
        agreement:
          "Our referral terms are straightforward: no exclusivity, no fees, just commissions.",
        materials:
          "Use our pre-designed flyers and email templates. Partners using these see 2x more referrals!",
        _done: "Amazing work! You're all set up and ready to start earning.",
      },
      advisor: {
        0: "Financial advisors are our highest-value partners, averaging $200K+ annually.",
        basicInfo:
          "Upload your CFP, CPA, or relevant credentials. This expedites your approval and increases client trust.",
        credentials:
          "Upload your CFP, CPA, or relevant credentials. This expedites your approval.",
        profile:
          "Detailed profiles attract better clients. Include your specialties and certifications.",
        banking:
          "Advisors typically earn $2,000-$5,000 per loan. Set up banking for seamless processing.",
        training:
          "This certification is required but invaluable. You'll master SBA loans and compliance.",
        agreement:
          "Advisor agreements include higher commission tiers and exclusive product access.",
        compliance: "Understanding compliance protects you and your clients.",
        _done: "Amazing work! You're all set up and ready to start earning.",
      },
    };

    const enrichedPartners = partners.map((p) => ({
      ...p,
      approvalRate:
        p.totalApplications > 0
          ? Math.round((p.totalFunded / p.totalApplications) * 100)
          : 0,
    }));
    const perfFiltered = enrichedPartners
      .filter(
        (p) =>
          p.name.toLowerCase().includes(perfSearchTerm.toLowerCase()) ||
          p.id.toLowerCase().includes(perfSearchTerm.toLowerCase()),
      )
      .sort((a, b) => {
        if (perfSortBy === "funded") return b.totalFunded - a.totalFunded;
        if (perfSortBy === "approved") return b.approvalRate - a.approvalRate;
        return b.commission - a.commission;
      });
    const avgApprovalRate =
      enrichedPartners.length > 0
        ? Math.round(
            enrichedPartners.reduce((s, p) => s + p.approvalRate, 0) /
              enrichedPartners.length,
          )
        : 0;
    const totalFundedVolume =
      enrichedPartners.reduce((s, p) => s + p.totalFunded * 150000, 0) /
      1000000;
    const topPerformer =
      [...enrichedPartners].sort((a, b) => b.totalFunded - a.totalFunded)[0]
        ?.name ?? "N/A";

    const filteredPartners = partners.filter(
      (p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toLowerCase().includes(searchTerm.toLowerCase()),
    );
    const totalCommission = partners.reduce((sum, p) => sum + p.commission, 0);
    const totalApplications = partners.reduce(
      (sum, p) => sum + p.totalApplications,
      0,
    );
    const activeCount = partners.filter((p) => p.status === "Active").length;

    return (
      <>
        <div className="space-y-6">
          <PageHeader
            title="Partner Management"
            description="Manage and onboard partner network."
            primaryAction={
              <>
                <UserPlus className="mr-2 h-5 w-5" />
                Add New Partner
              </>
            }
            onPrimaryAction={() => setShowCreateDialog(true)}
            primaryActionVariant="partner"
          />

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="partners" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                All Partners
              </TabsTrigger>
              <TabsTrigger
                value="performance"
                className="flex items-center gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                Performance Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="partners" className="mt-6 space-y-6">
              <div
                className="grid gap-4"
                style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}
              >
                <StatCard
                  label="Total Partners"
                  value={partners.length}
                  className="border-border"
                  valueClassName="text-foreground"
                />
                <StatCard
                  label="Active Partners"
                  value={activeCount}
                  className="border-border"
                  valueClassName="text-emerald-600"
                />
                <StatCard
                  label="Total Applications"
                  value={totalApplications}
                  className="border-border"
                  valueClassName="text-indigo-600"
                />
                <StatCard
                  label="Total Commissions"
                  value={formatCurrency(totalCommission)}
                  className="border-border"
                  valueClassName="text-purple-600"
                />
              </div>

              <SearchInput
                icon={<Search />}
                placeholder="Search partners by name, email, or ID..."
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSearchTerm(e.target.value)
                }
              />

              <Card variant="bordered">
                <CardHeader>
                  <CardTitle>All Partners</CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6 pt-4">
                  <div className="space-y-4">
                    {filteredPartners.length > 0 ? (
                      filteredPartners.map((partner) => (
                        <ListRow
                          key={partner.id}
                          className="flex items-start justify-between"
                        >
                          <div className="flex-1">
                            <div className="mb-2 flex items-center gap-3">
                              <Avatar className="rounded-lg">
                                <AvatarFallback className="rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 font-bold text-white">
                                  {partner.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <h3 className="text-foreground font-bold">
                                    {partner.name}
                                  </h3>
                                  <Badge
                                    className={
                                      partner.status === "Active"
                                        ? "rounded-full border-0 bg-emerald-100 text-emerald-700"
                                        : "rounded-full border-0 bg-amber-100 text-amber-700"
                                    }
                                  >
                                    {partner.status}
                                  </Badge>
                                  <Badge
                                    variant="secondary"
                                    className="rounded-full"
                                  >
                                    {partner.type}
                                  </Badge>
                                </div>
                                <p className="text-muted-foreground text-sm">
                                  {partner.id}
                                </p>
                              </div>
                            </div>
                            <div className="text-muted-foreground mt-3 grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
                              <span className="flex items-center gap-2">
                                <Mail className="h-4 w-4 shrink-0" />
                                {partner.email}
                              </span>
                              <span className="flex items-center gap-2">
                                <Phone className="h-4 w-4 shrink-0" />
                                {partner.phone}
                              </span>
                              <span className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 shrink-0" />
                                Joined {partner.joinedDate}
                              </span>
                              <span className="flex items-center gap-2">
                                <Shield className="h-4 w-4 shrink-0" />
                                {partner.totalFunded}/
                                {partner.totalApplications} funded
                              </span>
                            </div>
                            <div className="mt-3 flex items-center gap-4">
                              <div>
                                <p className="text-muted-foreground text-xs">
                                  Total Applications
                                </p>
                                <p className="text-foreground text-sm font-bold">
                                  {partner.totalApplications}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground text-xs">
                                  Total Funded
                                </p>
                                <p className="text-sm font-bold text-emerald-600">
                                  {partner.totalFunded}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground text-xs">
                                  Total Commissions
                                </p>
                                <p className="text-foreground text-sm font-bold">
                                  {formatCurrency(partner.commission)}
                                </p>
                              </div>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-5 w-5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <BarChart3 className="mr-2 h-4 w-4" />
                                View Performance
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Partner
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Mail className="mr-2 h-4 w-4" />
                                Send Message
                              </DropdownMenuItem>
                              {partner.status === "Pending" && (
                                <DropdownMenuItem>
                                  <CheckCircle className="mr-2 h-4 w-4" />
                                  Approve Partner
                                </DropdownMenuItem>
                              )}
                              {partner.status === "Active" && (
                                <DropdownMenuItem>
                                  <XCircle className="mr-2 h-4 w-4" />
                                  Deactivate
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Partner
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </ListRow>
                      ))
                    ) : (
                      <EmptyState
                        icon={<Users />}
                        message="No partners found"
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="performance" className="mt-6 space-y-6">
              <div
                className="grid gap-4"
                style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
              >
                <StatCard
                  label="Avg Approval Rate"
                  value={`${avgApprovalRate}%`}
                  icon={<Target />}
                  iconBackgroundStyle="linear-gradient(to bottom right, #2563eb, #4f46e5)"
                  className="border-border"
                />
                <StatCard
                  label="Total Funded Volume"
                  value={`$${totalFundedVolume.toFixed(1)}M`}
                  icon={<DollarSign />}
                  iconBackgroundStyle="linear-gradient(to bottom right, #059669, #0d9488)"
                  className="border-border"
                />
                <StatCard
                  label="Top Performer"
                  value={topPerformer}
                  icon={<TrendingUp />}
                  iconBackgroundStyle="linear-gradient(to bottom right, #7c3aed, #db2777)"
                  className="border-border"
                />
              </div>
              <Card variant="bordered">
                <CardHeader>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <CardTitle>Partner Performance Metrics</CardTitle>
                    <div className="flex items-center gap-2">
                      <Filter className="text-muted-foreground h-4 w-4" />
                      <Select
                        value={perfSortBy}
                        onValueChange={(v) => setPerfSortBy(v)}
                      >
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="funded">Sort by Funded</SelectItem>
                          <SelectItem value="approved">
                            Sort by Approval Rate
                          </SelectItem>
                          <SelectItem value="commission">
                            Sort by Commission
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <SearchInput
                      icon={<Search />}
                      placeholder="Search partners..."
                      value={perfSearchTerm}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setPerfSearchTerm(e.target.value)
                      }
                    />
                  </div>
                  <div className="border-border overflow-x-auto rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Partner</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead className="text-center">
                            Applications
                          </TableHead>
                          <TableHead className="text-center">Funded</TableHead>
                          <TableHead className="text-center">
                            Approval Rate
                          </TableHead>
                          <TableHead className="text-right">
                            Total Commissions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {perfFiltered.map((partner) => (
                          <TableRow key={partner.id}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8 rounded-lg">
                                  <AvatarFallback className="rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 text-xs font-bold text-white">
                                    {partner.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="text-foreground font-semibold">
                                    {partner.name}
                                  </p>
                                  <p className="text-muted-foreground text-xs">
                                    {partner.id}
                                  </p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary" className="capitalize">
                                {partner.type}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center font-semibold">
                              {partner.totalApplications}
                            </TableCell>
                            <TableCell className="text-center">
                              <span
                                className={
                                  partner.totalFunded > 0
                                    ? "font-semibold text-emerald-600"
                                    : "text-foreground font-semibold"
                                }
                              >
                                {partner.totalFunded}
                              </span>
                            </TableCell>
                            <TableCell className="text-center">
                              <div className="flex items-center justify-center gap-2">
                                <div className="bg-muted h-2 w-24 overflow-hidden rounded-full">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all"
                                    style={{
                                      width: `${partner.approvalRate}%`,
                                    }}
                                  />
                                </div>
                                <span className="text-foreground min-w-[2.5rem] font-semibold">
                                  {partner.approvalRate}%
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <span
                                className={
                                  partner.commission > 0
                                    ? "font-semibold text-purple-600"
                                    : "text-foreground font-semibold"
                                }
                              >
                                {formatCurrency(partner.commission)}
                              </span>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  {perfFiltered.length === 0 && (
                    <EmptyState icon={<Users />} message="No partners found" />
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <PartnerOnboarding
          open={showCreateDialog}
          onOpenChange={setShowCreateDialog}
          onComplete={() => {}}
          partnerTypes={partnerTypesForOnboarding}
          headerIcon={<Sparkles className="h-6 w-6" />}
          tipIcon={<Lightbulb className="h-5 w-5" />}
          aiTips={onboardingAiTips}
          onWatchGuide={() => {}}
        />
      </>
    );
  },
};
