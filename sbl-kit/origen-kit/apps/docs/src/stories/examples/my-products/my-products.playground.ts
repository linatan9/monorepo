export const myProductsPlaygroundCode = `import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@origen-kit/ui";
import {
  Building2,
  ArrowLeft,
  CheckCircle,
  Clock,
  FileText,
  Calendar,
  DollarSign,
  CreditCard,
  Bell,
  Settings,
  ArrowRight,
  Play,
  AlertCircle,
} from "lucide-react";

export function Pattern() {
  const navigate = (path) => {
    console.info("MyProductsPage navigation", path);
  };

  const activeProducts = [
    {
      id: 1,
      name: "Small Business Lending",
      type: "SBA 7(a)",
      status: "active",
      amount: 250000,
      monthlyPayment: 2500,
      nextPayment: "2025-01-15",
      link: "/LoanDetails"
    },
    {
      id: 2,
      name: "Working Capital Loan",
      type: "Conventional Term Loan",
      status: "active",
      amount: 150000,
      monthlyPayment: 1800,
      nextPayment: "2025-01-15",
      accountNumber: "WCL-2024-001"
    }
  ];

  const previousApplications = [
    {
      id: "APP-002",
      type: "Conventional Term Loan",
      amount: 150000,
      status: "approved",
      submittedDate: "2023-12-01",
      approvedDate: "2023-12-15",
      link: "/AdvisorDashboard"
    },
    {
      id: "APP-001",
      type: "Amazon Term Loan",
      amount: 75000,
      status: "completed",
      submittedDate: "2023-06-15",
      completedDate: "2023-11-30"
    }
  ];

  const incompleteApplications = [
    {
      id: "APP-003",
      type: "SBA 7(a)",
      amount: 500000,
      progress: 65,
      lastUpdated: "2025-01-10",
      nextStep: "Upload property appraisal",
      continueScreen: 2
    }
  ];

  const upcomingPayments = [
    { date: "2025-01-15", amount: 2500, loan: "SBA 7(a) Loan", status: "scheduled" },
    { date: "2025-01-15", amount: 1800, loan: "Working Capital Loan", status: "scheduled" },
    { date: "2025-02-15", amount: 2500, loan: "SBA 7(a) Loan", status: "upcoming" },
  ];

  const recentActivity = [
    { type: "payment", message: "Payment of $2,500 processed", date: "2024-12-15", icon: DollarSign, color: "text-green-600" },
    { type: "document", message: "Annual statement generated", date: "2024-12-01", icon: FileText, color: "text-blue-600" },
    { type: "application", message: "Application APP-003 updated", date: "2025-01-10", icon: Clock, color: "text-amber-600" },
  ];

  const quickActions = [
    { label: "Make a Payment", icon: CreditCard, color: "from-blue-600 to-blue-700", action: () => {} },
    { label: "View Statements", icon: FileText, color: "from-purple-600 to-purple-700", action: () => {} },
    { label: "Set Reminders", icon: Bell, color: "from-amber-600 to-amber-700", action: () => {} },
    { label: "Account Settings", icon: Settings, color: "from-slate-600 to-slate-700", action: () => {} },
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 border-green-200";
      case "approved":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "completed":
        return "bg-slate-100 text-slate-700 border-slate-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/10">
      <div className="bg-white/90 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/LendistryDashboard")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Hub
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">My Products</h1>
                <p className="text-xs text-slate-500">Manage all your Lendistry products</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Active Products
                </CardTitle>
                <CardDescription>Your current loans and products</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeProducts.map((product) => (
                  <div key={product.id} className="border rounded-xl p-4 bg-gradient-to-br from-white to-slate-50">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-slate-900">{product.name}</h4>
                        <p className="text-sm text-slate-600">{product.type}</p>
                      </div>
                      <span className={"px-3 py-1 rounded-full border text-xs font-semibold " + getStatusColor(product.status)}>
                        Active
                      </span>
                    </div>
                    
                    <div className="grid sm:grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-slate-500">Loan Amount</p>
                        <p className="text-lg font-bold text-slate-900">{formatCurrency(product.amount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Monthly Payment</p>
                        <p className="text-lg font-bold text-slate-900">{formatCurrency(product.monthlyPayment)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Next Payment</p>
                        <p className="text-sm text-slate-900 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {product.nextPayment}
                        </p>
                      </div>
                    </div>

                    {product.link ? (
                      <Button
                        size="sm"
                        className="w-full bg-indigo-600 hover:bg-indigo-700"
                        onClick={() => navigate(product.link)}
                      >
                        View Details <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" className="w-full">
                        Manage Account <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {incompleteApplications.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-600" />
                    Incomplete Applications
                  </CardTitle>
                  <CardDescription>Resume where you left off</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {incompleteApplications.map((app) => (
                    <div key={app.id} className="border rounded-xl p-4 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-slate-900">{app.id}</h4>
                          <p className="text-sm text-slate-600">{app.type} • {formatCurrency(app.amount)}</p>
                        </div>
                        <span className="px-3 py-1 rounded-full border border-amber-300 bg-amber-100 text-amber-700 text-xs font-semibold">
                          {app.progress}% Complete
                        </span>
                      </div>
                      
                      <div className="mb-3">
                        <div className="h-2 bg-amber-200 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-600" style={{ width: app.progress + "%" }} />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-3 text-sm text-slate-700">
                        <AlertCircle className="w-4 h-4 text-amber-600" />
                        <span>Next: {app.nextStep}</span>
                      </div>

                      <Button 
                        size="sm" 
                        className="w-full bg-amber-600 hover:bg-amber-700"
                        onClick={() => navigate("/Application?screen=" + app.continueScreen)}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Continue Application
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  Previous Applications
                </CardTitle>
                <CardDescription>Your application history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {previousApplications.map((app) => (
                    <div key={app.id} className="border rounded-xl p-4 bg-slate-50 hover:bg-slate-100 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-slate-900">{app.id}</h4>
                          <p className="text-sm text-slate-600">{app.type} • {formatCurrency(app.amount)}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <span className={"px-3 py-1 rounded-full border text-xs font-semibold " + getStatusColor(app.status)}>
                            {app.status === "completed" ? "Closed" : "Approved"}
                          </span>
                          {app.link && app.status === "approved" && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs h-7"
                              onClick={() => navigate(app.link)}
                            >
                              View
                            </Button>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">
                        Submitted: {new Date(app.submittedDate).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickActions.map((action, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    className="w-full justify-start hover:bg-slate-50"
                    onClick={action.action}
                  >
                    <div className={"w-8 h-8 bg-gradient-to-br " + action.color + " rounded-lg flex items-center justify-center mr-3"}>
                      <action.icon className="w-4 h-4 text-white" />
                    </div>
                    {action.label}
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  Upcoming Payments
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingPayments.map((payment, i) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-slate-900">{formatCurrency(payment.amount)}</span>
                      <span className={
                        "text-xs px-2 py-1 rounded-full " +
                        (payment.status === "scheduled"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-slate-100 text-slate-700")
                      }>
                        {payment.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{payment.loan}</p>
                    <p className="text-xs text-slate-500 mt-1">{payment.date}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-start gap-3 pb-3 border-b last:border-0">
                    <activity.icon className={"w-5 h-5 mt-0.5 " + activity.color} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-900">{activity.message}</p>
                      <p className="text-xs text-slate-500">{activity.date}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
`;
