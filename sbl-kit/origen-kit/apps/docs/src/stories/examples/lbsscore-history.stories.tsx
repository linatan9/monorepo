import type { Meta, StoryObj } from "@storybook/react";
import { useState, type ComponentType } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Progress,
} from "@origen-kit/ui";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowLeft,
  TrendingUp,
  Award,
  Calendar,
  Info,
  CheckCircle,
} from "lucide-react";

const scoreData: Record<string, { date: string; score: number; cashFlow: number; revenue: number; creditHistory: number }[]> = {
  "30": [
    { date: "Dec 15", score: 72, cashFlow: 75, revenue: 68, creditHistory: 73 },
    { date: "Dec 20", score: 74, cashFlow: 76, revenue: 70, creditHistory: 75 },
    { date: "Dec 25", score: 76, cashFlow: 78, revenue: 72, creditHistory: 77 },
    { date: "Dec 30", score: 78, cashFlow: 80, revenue: 74, creditHistory: 79 },
    { date: "Jan 4", score: 80, cashFlow: 82, revenue: 76, creditHistory: 81 },
    { date: "Jan 9", score: 82, cashFlow: 84, revenue: 78, creditHistory: 83 },
    { date: "Jan 14", score: 85, cashFlow: 87, revenue: 82, creditHistory: 86 },
  ],
  "90": [
    { date: "Oct 15", score: 65, cashFlow: 68, revenue: 62, creditHistory: 66 },
    { date: "Nov 1", score: 68, cashFlow: 70, revenue: 64, creditHistory: 69 },
    { date: "Nov 15", score: 70, cashFlow: 72, revenue: 66, creditHistory: 71 },
    { date: "Dec 1", score: 72, cashFlow: 75, revenue: 68, creditHistory: 73 },
    { date: "Dec 15", score: 76, cashFlow: 78, revenue: 72, creditHistory: 77 },
    { date: "Jan 1", score: 80, cashFlow: 82, revenue: 76, creditHistory: 81 },
    { date: "Jan 14", score: 85, cashFlow: 87, revenue: 82, creditHistory: 86 },
  ],
  "120": [
    { date: "Sep 15", score: 60, cashFlow: 62, revenue: 58, creditHistory: 61 },
    { date: "Oct 1", score: 63, cashFlow: 65, revenue: 60, creditHistory: 64 },
    { date: "Oct 15", score: 65, cashFlow: 68, revenue: 62, creditHistory: 66 },
    { date: "Nov 1", score: 68, cashFlow: 70, revenue: 64, creditHistory: 69 },
    { date: "Nov 15", score: 72, cashFlow: 75, revenue: 68, creditHistory: 73 },
    { date: "Dec 1", score: 76, cashFlow: 78, revenue: 72, creditHistory: 77 },
    { date: "Dec 15", score: 80, cashFlow: 82, revenue: 76, creditHistory: 81 },
    { date: "Jan 1", score: 82, cashFlow: 84, revenue: 78, creditHistory: 83 },
    { date: "Jan 14", score: 85, cashFlow: 87, revenue: 82, creditHistory: 86 },
  ],
};

type ScoreComponentItem = {
  name: string;
  score: number;
  weight: string;
  status: string;
  icon: ComponentType<{ className?: string }>;
};

const scoreComponents: ScoreComponentItem[] = [
  { name: "Cash Flow Stability", score: 87, weight: "35%", status: "excellent", icon: CheckCircle },
  { name: "Revenue Trends", score: 82, weight: "30%", status: "strong", icon: TrendingUp },
  { name: "Credit History", score: 86, weight: "20%", status: "excellent", icon: Award },
  { name: "Business Age", score: 90, weight: "15%", status: "excellent", icon: Calendar },
];

const CHART_GRID_STROKE = "#e2e8f0";
const AXIS_STROKE = "#64748b";
const TOOLTIP_STYLE = {
  backgroundColor: "white",
  border: "2px solid #e2e8f0",
  borderRadius: "12px",
  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
};

/** Green progress bar in Score Breakdown */
const progressBarGreenClass = "[&>*]:!bg-[#10b981]";

function getStatusClasses(status: string): string {
  switch (status) {
    case "excellent":
      return "text-green-600 bg-green-100 border-green-200";
    case "strong":
      return "text-blue-600 bg-blue-100 border-blue-200";
    case "good":
      return "text-indigo-600 bg-indigo-100 border-indigo-200";
    default:
      return "text-muted-foreground bg-muted border-border";
  }
}

function ScoreBreakdownRow({ component }: { component: ScoreComponentItem }) {
  const IconComponent = component.icon;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <IconComponent className="w-4 h-4 shrink-0 text-emerald-600" />
          <span className="text-sm font-medium text-slate-900 truncate">{component.name}</span>
        </div>
        <span className="text-sm font-bold text-slate-900 shrink-0">{component.score}</span>
      </div>
      <div className="flex items-center gap-2">
        <Progress
          value={component.score}
          className={`h-2 flex-1 min-w-0 !bg-slate-100 ${progressBarGreenClass}`}
        />
        <span className="text-xs text-slate-500 shrink-0 w-9 text-right">{component.weight}</span>
      </div>
      <Badge variant="outline" className={getStatusClasses(component.status)}>
        {component.status}
      </Badge>
    </div>
  );
}

function TimeframeButtons({
  value,
  onChange,
}: {
  value: "30" | "90" | "120";
  onChange: (v: "30" | "90" | "120") => void;
}) {
  return (
    <div className="flex gap-2">
      {(["30", "90", "120"] as const).map((days) => (
        <Button
          key={days}
          size="sm"
          variant={value === days ? "default" : "outline"}
          onClick={() => onChange(days)}
          className={value === days ? "!bg-[#7c3aed] hover:!bg-[#6d28d9]" : ""}
        >
          {days} days
        </Button>
      ))}
    </div>
  );
}

function ImprovementTipCard({
  title,
  description,
  className,
}: {
  title: string;
  description: string;
  className: string;
}) {
  return (
    <div className={`p-3 rounded-lg border ${className}`}>
      <p className="text-sm font-semibold text-slate-900 mb-1">{title}</p>
      <p className="text-xs text-slate-600">{description}</p>
    </div>
  );
}

function MilestoneRow({
  achieved,
  title,
  date,
}: {
  achieved: boolean;
  title: string;
  date: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${achieved ? "" : "opacity-50"}`}>
      {achieved ? (
        <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
      ) : (
        <div className="w-5 h-5 border-2 border-slate-300 rounded-full shrink-0" />
      )}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${achieved ? "text-slate-900" : "text-slate-600"}`}>{title}</p>
        <p className="text-xs text-slate-500">{date}</p>
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Examples/LBS Score History",
  parameters: {
    docs: {
      description: {
        component:
          "LBS Score History page: current score, score trend (area chart), score components over time (line chart), score breakdown, improvement tips, milestones. Built with Card, Button, Progress from @origen-kit/ui and recharts; colors match original (green score, purple charts, blue strong).",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: function LBSScoreHistoryStory() {
    const [timeframe, setTimeframe] = useState<"30" | "90" | "120">("30");
    const data = scoreData[timeframe];
    const currentScore = 85;
    const scoreImprovement = data[data.length - 1].score - data[0].score;

    return (
      <div className="min-h-screen bg-white">
        <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Hub
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-green-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900">LBS Score History</h1>
                  <p className="text-xs text-slate-500">Track your score improvement over time</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column: Current score + two charts */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-2 border-green-100 bg-gradient-to-br from-white to-green-50/30">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-slate-600 mb-2">Current LBS Score</p>
                    <div className="text-6xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-2">
                      {currentScore}
                    </div>
                    <div className="flex items-center justify-center gap-2 text-green-600">
                      <TrendingUp className="w-5 h-5" />
                      <span className="text-lg font-semibold">+{scoreImprovement} points</span>
                      <span className="text-sm text-slate-600">in last {timeframe} days</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-4">
                      Excellent — You&apos;re in a strong position for loan approval
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Score Trend — area chart (green) like original */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Score Trend</CardTitle>
                      <CardDescription>Your LBS score over time</CardDescription>
                    </div>
                    <TimeframeButtons value={timeframe} onChange={setTimeframe} />
                  </div>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID_STROKE} />
                      <XAxis dataKey="date" stroke={AXIS_STROKE} style={{ fontSize: "12px" }} />
                      <YAxis domain={[0, 100]} stroke={AXIS_STROKE} style={{ fontSize: "12px" }} />
                      <Tooltip contentStyle={TOOLTIP_STYLE} />
                      <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#10b981"
                        strokeWidth={3}
                        fill="url(#scoreGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Score Components Over Time — line chart (3 lines) like original */}
              <Card>
                <CardHeader>
                  <CardTitle>Score Components Over Time</CardTitle>
                  <CardDescription>Track individual factors contributing to your score</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID_STROKE} />
                      <XAxis dataKey="date" stroke={AXIS_STROKE} style={{ fontSize: "12px" }} />
                      <YAxis domain={[0, 100]} stroke={AXIS_STROKE} style={{ fontSize: "12px" }} />
                      <Tooltip contentStyle={TOOLTIP_STYLE} />
                      <Line type="monotone" dataKey="cashFlow" stroke="#10b981" strokeWidth={2} name="Cash Flow" dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="revenue" stroke="#64748b" strokeWidth={2} name="Revenue" dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="creditHistory" stroke="#8b5cf6" strokeWidth={2} name="Credit" dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Right column: Score Breakdown, Improvement Tips, Score Milestones (order as in original) */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Score Breakdown</CardTitle>
                  <CardDescription>Weighted components of your LBS score</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {scoreComponents.map((component, i) => (
                    <ScoreBreakdownRow key={i} component={component} />
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Improvement Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ImprovementTipCard
                    title="Maintain Consistent Cash Flow"
                    description="Keep your account balances stable month-to-month"
                    className="bg-blue-50 border-blue-200"
                  />
                  <ImprovementTipCard
                    title="Upload Recent Statements"
                    description="Regular document updates improve your score"
                    className="bg-green-50 border-green-200"
                  />
                  <ImprovementTipCard
                    title="Monitor Credit Regularly"
                    description="Stay on top of business credit reports"
                    className="bg-purple-50 border-purple-200"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Score Milestones</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <MilestoneRow achieved title="Reached 80+ Score" date="Jan 4, 2025" />
                  <MilestoneRow achieved title="Cash Flow Excellent" date="Jan 9, 2025" />
                  <MilestoneRow achieved={false} title="Reach 90+ Score" date="Next milestone" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  },
};
