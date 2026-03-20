import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Bell,
  Calendar,
  CheckCircle2,
  Eye,
  FileText,
  Lock,
  Mail,
  Save,
  Trash2,
  User,
  Clock,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@origen-kit/ui";

// ─── Types ────────────────────────────────────────────────────────────────────

type TabValue = "profile" | "security" | "notifications" | "applications";

type UserRecord = {
  id: string;
  full_name: string;
  email: string;
  role: string;
  created_date: string;
};

type ProfileData = Pick<UserRecord, "full_name" | "email">;

type PasswordData = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  icon: "user" | "file" | "lock" | "bell";
  color: "indigo" | "emerald" | "amber" | "slate";
};

type NotificationSettings = {
  emailNotifications: boolean;
  applicationUpdates: boolean;
  marketingEmails: boolean;
  smsNotifications: boolean;
};

type ApplicationItem = {
  id: string;
  loanType: string;
  loanAmount: number;
  status: "approved" | "under_review" | "submitted";
  submittedDate: string;
  lastUpdate: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const INITIAL_USER: UserRecord = {
  id: "USR-20481",
  full_name: "Jordan Taylor",
  email: "jordan.taylor@example.com",
  role: "borrower",
  created_date: "2024-02-14T10:00:00.000Z",
};

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Profile updated",
    message: "Your contact details were updated successfully.",
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    read: false,
    icon: "user",
    color: "indigo",
  },
  {
    id: "notif-2",
    title: "Application approved",
    message: "Your small business loan application for ABC Corp was approved.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    read: false,
    icon: "file",
    color: "emerald",
  },
  {
    id: "notif-3",
    title: "Security reminder",
    message: "We recommend updating your password every 90 days.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    read: true,
    icon: "lock",
    color: "amber",
  },
];

const INITIAL_APPLICATIONS: ApplicationItem[] = [
  {
    id: "APP-10024",
    loanType: "Business Line of Credit",
    loanAmount: 125000,
    status: "approved",
    submittedDate: "2026-02-18T09:30:00.000Z",
    lastUpdate: "2026-03-12T11:00:00.000Z",
  },
  {
    id: "APP-10071",
    loanType: "Equipment Financing",
    loanAmount: 48000,
    status: "under_review",
    submittedDate: "2026-03-02T13:15:00.000Z",
    lastUpdate: "2026-03-16T08:45:00.000Z",
  },
];

// ─── Utilities ─────────────────────────────────────────────────────────────────

function formatTimeAgo(timestamp: string) {
  const deltaMs = Date.now() - new Date(timestamp).getTime();
  const deltaMinutes = Math.max(1, Math.floor(deltaMs / 60000));

  if (deltaMinutes < 60) return String(deltaMinutes) + " min ago";

  const deltaHours = Math.floor(deltaMinutes / 60);
  if (deltaHours < 24)
    return (
      String(deltaHours) + " hour" + (deltaHours === 1 ? "" : "s") + " ago"
    );

  const deltaDays = Math.floor(deltaHours / 24);
  return String(deltaDays) + " day" + (deltaDays === 1 ? "" : "s") + " ago";
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function getNotificationIcon(icon: NotificationItem["icon"]) {
  switch (icon) {
    case "user":
      return User;
    case "file":
      return FileText;
    case "lock":
      return Lock;
    case "bell":
    default:
      return Bell;
  }
}

function getNotificationColorClasses(color: NotificationItem["color"]) {
  switch (color) {
    case "emerald":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "amber":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "slate":
      return "bg-slate-50 text-slate-700 border-slate-200";
    case "indigo":
    default:
      return "bg-indigo-50 text-indigo-700 border-indigo-200";
  }
}

function getStatusColor(status: ApplicationItem["status"]) {
  switch (status) {
    case "approved":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "under_review":
      return "bg-blue-100 text-blue-700 border-blue-200";
    case "submitted":
    default:
      return "bg-slate-50 text-slate-700 border-slate-200";
  }
}

function getStatusIcon(status: ApplicationItem["status"]) {
  switch (status) {
    case "approved":
      return <CheckCircle2 className="h-3.5 w-3.5" />;
    case "under_review":
      return <Clock className="h-4 w-4" />;
    case "submitted":
    default:
      return <Bell className="h-3.5 w-3.5" />;
  }
}

// ─── Component ────────────────────────────────────────────────────────────────

export function UserProfilePage() {
  const [activeTab, setActiveTab] = useState<TabValue>("profile");
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<UserRecord>(INITIAL_USER);
  const [profileData, setProfileData] = useState<ProfileData>({
    full_name: INITIAL_USER.full_name,
    email: INITIAL_USER.email,
  });
  const [passwordData, setPasswordData] = useState<PasswordData>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  );
  const [notificationSettings, setNotificationSettings] =
    useState<NotificationSettings>({
      emailNotifications: true,
      applicationUpdates: true,
      marketingEmails: false,
      smsNotifications: true,
    });
  const [applications] = useState<ApplicationItem[]>(INITIAL_APPLICATIONS);

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.read).length,
    [notifications],
  );

  const runSavingAction = (onDone?: () => void) => {
    setSaving(true);
    window.setTimeout(() => {
      onDone?.();
      setSaving(false);
    }, 600);
  };

  const handleSaveProfile = () => {
    runSavingAction(() => {
      setUser((currentUser) => ({
        ...currentUser,
        full_name: profileData.full_name,
        email: profileData.email,
      }));
    });
  };

  const handleChangePassword = () => {
    runSavingAction(() => {
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    });
  };

  const handleSaveNotificationSettings = () => {
    runSavingAction();
  };

  const markAsRead = (id: string) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    );
  };

  const markAllAsRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({ ...notification, read: true })),
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications((current) =>
      current.filter((notification) => notification.id !== id),
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button variant="ghost" size="sm" className="w-fit">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Application
              </Button>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-slate-900">
                    Profile &amp; Settings
                  </h1>
                  <p className="text-xs text-slate-500">Manage your account</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50 px-3 py-1.5">
              <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span className="text-sm font-medium text-slate-700">
                {user.full_name || user.email}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as TabValue)}
          className="space-y-6"
        >
          <TabsList className="grid h-auto w-full max-w-2xl grid-cols-2 gap-2 md:grid-cols-4">
            <TabsTrigger
              value="profile"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white"
            >
              <User className="mr-2 h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger
              value="security"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white"
            >
              <Lock className="mr-2 h-4 w-4" />
              Security
            </TabsTrigger>
            <TabsTrigger
              value="notifications"
              className="relative data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white"
            >
              <Bell className="mr-2 h-4 w-4" />
              Notifications
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
                  {unreadCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="applications"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white"
            >
              <FileText className="mr-2 h-4 w-4" />
              Applications
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <div className="">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>
                    Update your account details and personal information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="full_name">Full Name</Label>
                      <div className="relative mt-1">
                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                          id="full_name"
                          value={profileData.full_name}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              full_name: e.target.value,
                            })
                          }
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative mt-1">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                          id="email"
                          type="email"
                          value={profileData.email}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              email: e.target.value,
                            })
                          }
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button
                      onClick={handleSaveProfile}
                      disabled={saving}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                    >
                      {saving ? (
                        <>
                          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="mr-2 h-4 w-4" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Account Details</CardTitle>
                  <CardDescription>Your account information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between border-b py-2">
                    <span className="text-slate-600">Account ID</span>
                    <span className="font-mono text-sm text-slate-900">
                      {user.id}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b py-2">
                    <span className="text-slate-600">Role</span>
                    <span className="font-semibold capitalize text-slate-900">
                      {user.role || "User"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-slate-600">Member Since</span>
                    <span className="text-slate-900">
                      {user.created_date
                        ? new Date(user.created_date).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card className="max-w-3xl">
              <CardHeader>
                <CardTitle>Change Password</CardTitle>
                <CardDescription>
                  Update your password to keep your account secure
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="current_password">Current Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="current_password"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          currentPassword: e.target.value,
                        })
                      }
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="new_password">New Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="new_password"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          newPassword: e.target.value,
                        })
                      }
                      className="pl-10"
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Must be at least 8 characters
                  </p>
                </div>

                <div>
                  <Label htmlFor="confirm_password">Confirm New Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="confirm_password"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          confirmPassword: e.target.value,
                        })
                      }
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    onClick={handleChangePassword}
                    disabled={
                      saving ||
                      !passwordData.currentPassword ||
                      !passwordData.newPassword ||
                      passwordData.newPassword.length < 8 ||
                      passwordData.newPassword !== passwordData.confirmPassword
                    }
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                  >
                    {saving ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Updating...
                      </>
                    ) : (
                      "Change Password"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Notification Center
                      {unreadCount > 0 && (
                        <Badge className="bg-red-500 text-white hover:bg-red-500">
                          {unreadCount} new
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription>
                      Stay updated with your loan application progress
                    </CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {unreadCount > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={markAllAsRead}
                        className="text-xs"
                      >
                        <Eye className="mr-1 h-3 w-3" />
                        Mark all read
                      </Button>
                    )}
                    {notifications.length > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={clearAllNotifications}
                        className="text-xs text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Clear all
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {notifications.length === 0 ? (
                  <div className="py-12 text-center">
                    <Bell className="mx-auto mb-3 h-12 w-12 text-slate-300" />
                    <p className="mb-2 text-slate-600">No notifications</p>
                    <p className="text-sm text-slate-500">
                      You're all caught up! We'll notify you of any updates.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {notifications.map((notif) => {
                      const IconComponent = getNotificationIcon(notif.icon);
                      return (
                        <div
                          key={notif.id}
                          className={[
                            "rounded-xl border p-4 transition-all",
                            notif.read
                              ? "bg-white hover:border-slate-300"
                              : "border-indigo-200 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 hover:border-indigo-300",
                          ].join(" ")}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={[
                                "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border",
                                getNotificationColorClasses(notif.color),
                              ].join(" ")}
                            >
                              <IconComponent className="h-5 w-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="mb-1 flex items-start justify-between gap-2">
                                <h4 className="text-sm font-semibold text-slate-900">
                                  {notif.title}
                                  {!notif.read && (
                                    <span className="ml-2 inline-block h-2 w-2 rounded-full bg-indigo-600" />
                                  )}
                                </h4>
                                <span className="whitespace-nowrap text-xs text-slate-500">
                                  {formatTimeAgo(notif.timestamp)}
                                </span>
                              </div>
                              <p className="mb-3 text-sm text-slate-600">
                                {notif.message}
                              </p>
                              <div className="flex items-center gap-2">
                                {!notif.read && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => markAsRead(notif.id)}
                                    className="h-7 px-2 text-xs text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700"
                                  >
                                    <Eye className="mr-1 h-3 w-3" />
                                    Mark as read
                                  </Button>
                                )}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteNotification(notif.id)}
                                  className="h-7 px-2 text-xs text-red-600 hover:bg-red-50 hover:text-red-700"
                                >
                                  <Trash2 className="mr-1 h-3 w-3" />
                                  Delete
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Manage how you receive updates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="email-notifications">
                      Email Notifications
                    </Label>
                    <p className="text-sm text-slate-500">
                      Receive email updates about your account
                    </p>
                  </div>
                  <Switch
                    id="email-notifications"
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        emailNotifications: checked,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="app-updates">Application Updates</Label>
                    <p className="text-sm text-slate-500">
                      Get notified when your application status changes
                    </p>
                  </div>
                  <Switch
                    id="app-updates"
                    checked={notificationSettings.applicationUpdates}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        applicationUpdates: checked,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="marketing">Marketing Emails</Label>
                    <p className="text-sm text-slate-500">
                      Receive news about loan products and offers
                    </p>
                  </div>
                  <Switch
                    id="marketing"
                    checked={notificationSettings.marketingEmails}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        marketingEmails: checked,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="sms">SMS Notifications</Label>
                    <p className="text-sm text-slate-500">
                      Get text messages for urgent updates
                    </p>
                  </div>
                  <Switch
                    id="sms"
                    checked={notificationSettings.smsNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        smsNotifications: checked,
                      })
                    }
                  />
                </div>

                <div className="pt-4">
                  <Button
                    onClick={handleSaveNotificationSettings}
                    disabled={saving}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                  >
                    {saving ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Preferences
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Application History</CardTitle>
                <CardDescription>
                  View and track all your loan applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                {applications.length === 0 ? (
                  <div className="py-12 text-center">
                    <FileText className="mx-auto mb-3 h-12 w-12 text-slate-300" />
                    <p className="mb-2 text-slate-600">No applications yet</p>
                    <p className="text-sm text-slate-500">
                      Your loan applications will appear here
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map((app) => (
                      <div
                        key={app.id}
                        className="rounded-xl border bg-gradient-to-br from-white to-slate-50/50 p-4 transition-colors hover:border-indigo-300"
                      >
                        <div className="mb-3 flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
                              <FileText className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-900">
                                {app.id}
                              </h4>
                              <p className="text-sm text-slate-600">
                                {app.loanType}
                              </p>
                            </div>
                          </div>
                          <div
                            className={`flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${getStatusColor(app.status)}`}
                          >
                            {getStatusIcon(app.status)}
                            <span className="capitalize">
                              {app.status.replace("_", " ")}
                            </span>
                          </div>
                        </div>

                        <div className="mb-3 grid gap-4 sm:grid-cols-3">
                          <div>
                            <p className="mb-1 text-xs text-slate-500">
                              Loan Amount
                            </p>
                            <p className="text-lg font-bold text-slate-900">
                              {formatCurrency(app.loanAmount)}
                            </p>
                          </div>
                          <div>
                            <p className="mb-1 text-xs text-slate-500">
                              Submitted
                            </p>
                            <p className="flex items-center gap-1 text-sm text-slate-900">
                              <Calendar className="h-3 w-3" />
                              {new Date(app.submittedDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="mb-1 text-xs text-slate-500">
                              Last Update
                            </p>
                            <p className="text-sm text-slate-900">
                              {new Date(app.lastUpdate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                        >
                          View Details
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
