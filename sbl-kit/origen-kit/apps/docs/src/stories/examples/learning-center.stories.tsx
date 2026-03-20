import type { Meta, StoryObj } from "@storybook/react";
import { type ComponentType, useState } from "react";
import {
  GraduationCap,
  PlayCircle,
  FileText,
  Award,
  Lightbulb,
  Target,
  Zap,
  Trophy,
  BookOpen,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
} from "@origen-kit/ui";

const courses = [
  {
    title: "Partner Onboarding",
    duration: "30 min",
    completed: true,
    type: "video",
  },
  {
    title: "SBA Loan Fundamentals",
    duration: "45 min",
    completed: true,
    type: "video",
  },
  {
    title: "Document Requirements Guide",
    duration: "15 min",
    completed: false,
    type: "pdf",
  },
  {
    title: "Sales Techniques Workshop",
    duration: "60 min",
    completed: false,
    type: "video",
  },
  {
    title: "Advanced Underwriting Tips",
    duration: "40 min",
    completed: false,
    type: "video",
  },
];

const lbsDocs = [
  {
    title: "LBS Overview & Methodology",
    content:
      "The Lendistry Business Score (LBS) is a proprietary algorithm that evaluates business creditworthiness. Score ranges from 0-850, with 750+ considered excellent.",
  },
  {
    title: "LBS Scoring Factors",
    content:
      "Key factors: Financial Performance (30%), Payment History (25%), Business Fundamentals (25%), Growth Metrics (20%).",
  },
  {
    title: "Improving LBS Score",
    content:
      "Ensure clean financial records, maintain consistent payment history, diversify revenue streams, and demonstrate business growth.",
  },
  {
    title: "Using LBS in Sales",
    content:
      "Present LBS as a diagnostic tool, not a barrier. Use the score breakdown to identify improvement areas with clients.",
  },
];

const loanProducts = [
  {
    title: "SBA 7(a) Loans",
    content:
      "The most flexible SBA loan program. Amounts: $30K-$5M. Terms: up to 10 years for working capital, 25 years for real estate.",
  },
  {
    title: "Working Capital Loans",
    content:
      "Short-term financing for cash flow. Amounts: $10K-$1M. Terms: 1-5 years with flexible payment schedules.",
  },
  {
    title: "Equipment Financing",
    content:
      "Specialized loans with equipment as collateral. Amounts: up to $500K. Terms: 3-7 years matched to equipment life.",
  },
  {
    title: "Real Estate & Expansion",
    content:
      "Long-term financing for property purchase or facility expansion. Amounts: up to $5M. Terms: up to 25 years.",
  },
];

const meta: Meta = {
  title: "Examples/Learning Center",
  parameters: {
    docs: {
      description: {
        component:
          "A partner learning center with tabbed sections for courses, success tips, documentation, and loan products. Built with Card, Button, and Lucide icons.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

function IconBadge({
  icon: Icon,
  className,
}: {
  icon: ComponentType<{ className?: string }>;
  className: string;
}) {
  return (
    <div className={className}>
      <Icon className="h-6 w-6 text-white" />
    </div>
  );
}

function LearningCenter() {
  const [activeSection, setActiveSection] = useState("courses");

  return (
    <div className="space-y-6">
      {/* Section Tiles */}
      <div className="grid grid-cols-2 gap-4">
        <Card
          className={`cursor-pointer border-2 transition-all ${activeSection === "courses" ? "border-primary/30 shadow-lg" : "border-border hover:border-primary/30"}`}
          onClick={() => setActiveSection("courses")}
        >
          <CardContent className="p-6 text-center">
            <IconBadge
              icon={BookOpen}
              className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[hsl(var(--accent-learning-courses-from))] to-[hsl(var(--accent-learning-courses-to))]"
            />
            <p className="text-foreground font-bold">Courses & Resources</p>
          </CardContent>
        </Card>

        <Card
          className={`cursor-pointer border-2 transition-all ${activeSection === "tips" ? "border-primary/30 shadow-lg" : "border-border hover:border-primary/30"}`}
          onClick={() => setActiveSection("tips")}
        >
          <CardContent className="p-6 text-center">
            <IconBadge
              icon={Lightbulb}
              className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[hsl(var(--accent-learning-tips-from))] to-[hsl(var(--accent-learning-tips-to))]"
            />
            <p className="text-foreground font-bold">Success Tips</p>
          </CardContent>
        </Card>

        <Card
          className={`cursor-pointer border-2 transition-all ${activeSection === "lbs" ? "border-primary/30 shadow-lg" : "border-border hover:border-primary/30"}`}
          onClick={() => setActiveSection("lbs")}
        >
          <CardContent className="p-6 text-center">
            <IconBadge
              icon={Target}
              className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[hsl(var(--accent-learning-docs-from))] to-[hsl(var(--accent-learning-docs-to))]"
            />
            <p className="text-foreground font-bold">LBS Documentation</p>
          </CardContent>
        </Card>

        <Card
          className={`cursor-pointer border-2 transition-all ${activeSection === "products" ? "border-primary/30 shadow-lg" : "border-border hover:border-primary/30"}`}
          onClick={() => setActiveSection("products")}
        >
          <CardContent className="p-6 text-center">
            <IconBadge
              icon={Zap}
              className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[hsl(var(--accent-learning-products-from))] to-[hsl(var(--accent-learning-products-to))]"
            />
            <p className="text-foreground font-bold">Loan Products</p>
          </CardContent>
        </Card>
      </div>
      {/* Courses Section */}
      {activeSection === "courses" && (
        <Card className="border-primary/20 border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-[hsl(var(--accent-learning-courses-foreground))]" />
              Learning & Enablement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {courses.map((course, i) => {
                const Icon = course.type === "video" ? PlayCircle : FileText;
                return (
                  <div
                    key={i}
                    className="bg-card border-border hover:border-primary/30 rounded-lg border-2 p-4 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-[hsl(var(--accent-learning-courses-foreground))]" />
                        <div>
                          <p className="text-foreground font-bold">
                            {course.title}
                          </p>
                          <p className="text-muted-foreground text-sm">
                            {course.duration}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {course.completed && (
                          <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                            <Award className="h-3 w-3" />
                            Completed
                          </span>
                        )}
                        <Button
                          size="sm"
                          variant={course.completed ? "outline" : "default"}
                        >
                          {course.completed ? "Review" : "Start"}
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
      {/* Success Tips */}
      {activeSection === "tips" && (
        <Card className="border-2 border-[hsl(var(--accent-learning-tips-border))]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-[hsl(var(--accent-learning-tips-foreground))]" />
              Partner Success Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border-2 border-[hsl(var(--accent-tip-1-border))] bg-gradient-to-br from-[hsl(var(--accent-tip-1-from))] to-[hsl(var(--accent-tip-1-to))] p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 text-slate-900">
                    <h4 className="mb-1 font-bold">
                      Boost Your Conversion Rate
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-700">
                      Your average conversion is 69%. Focus on document
                      completeness at submission - partners with complete docs
                      see 85%+ conversion rates.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border-2 border-[hsl(var(--accent-tip-2-border))] bg-gradient-to-br from-[hsl(var(--accent-tip-2-from))] to-[hsl(var(--accent-tip-2-to))] p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 text-slate-900">
                    <h4 className="mb-1 font-bold">
                      Excellent Processing Speed!
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-700">
                      You're processing 28% faster than industry average. This
                      gives your clients a competitive edge!
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border-2 border-[hsl(var(--accent-tip-3-border))] bg-gradient-to-br from-[hsl(var(--accent-tip-3-from))] to-[hsl(var(--accent-tip-3-to))] p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <Lightbulb className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 text-slate-900">
                    <h4 className="mb-1 font-bold">Real Estate Opportunity</h4>
                    <p className="text-sm leading-relaxed text-slate-700">
                      Your Real Estate conversion is 50%. Common issues:
                      incomplete financial docs or mismatched loan amounts.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border-2 border-[hsl(var(--accent-tip-4-border))] bg-gradient-to-br from-[hsl(var(--accent-tip-4-from))] to-[hsl(var(--accent-tip-4-to))] p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <Trophy className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 text-slate-900">
                    <h4 className="mb-1 font-bold">Climb The Leaderboard</h4>
                    <p className="text-sm leading-relaxed text-slate-700">
                      You're #4 this month! Just 10 more funded loans to reach
                      top 3 and unlock bonus commissions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      {/* LBS Documentation */}
      {activeSection === "lbs" && (
        <Card className="border-2 border-[hsl(var(--accent-learning-docs-border))]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-[hsl(var(--accent-learning-docs-foreground))]" />
              LBS (Lendistry Business Score)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lbsDocs.map((doc, i) => (
                <div
                  key={i}
                  className="bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-docs-border))] p-4 transition-all hover:border-[hsl(var(--accent-learning-docs-foreground))]"
                >
                  <h4 className="text-foreground mb-2 font-bold">
                    {doc.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {doc.content}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      {/* Loan Products */}
      {activeSection === "products" && (
        <Card className="border-2 border-[hsl(var(--accent-learning-products-border))]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-[hsl(var(--accent-learning-products-foreground))]" />
              Lendistry Loan Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loanProducts.map((doc, i) => (
                <div
                  key={i}
                  className="bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-products-border))] p-4 transition-all hover:border-[hsl(var(--accent-learning-products-foreground))]"
                >
                  <h4 className="text-foreground mb-2 font-bold">
                    {doc.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {doc.content}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button } from "@origen-kit/ui"

export function Pattern() {
  const [activeSection, setActiveSection] = React.useState("courses")

  const courses = [
    { title: "Partner Onboarding", duration: "30 min", completed: true, type: "video" },
    { title: "SBA Loan Fundamentals", duration: "45 min", completed: true, type: "video" },
    { title: "Document Requirements Guide", duration: "15 min", completed: false, type: "pdf" },
    { title: "Sales Techniques Workshop", duration: "60 min", completed: false, type: "video" },
    { title: "Advanced Underwriting Tips", duration: "40 min", completed: false, type: "video" },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Card
          className={"cursor-pointer border-2 transition-all " + (activeSection === "courses" ? "border-primary/30 shadow-lg" : "border-border hover:border-primary/30")}
          onClick={() => setActiveSection("courses")}
        >
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-[hsl(var(--accent-learning-courses-from))] to-[hsl(var(--accent-learning-courses-to))] rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <p className="font-bold text-foreground">Courses & Resources</p>
          </CardContent>
        </Card>

        <Card
          className={"cursor-pointer border-2 transition-all " + (activeSection === "tips" ? "border-primary/30 shadow-lg" : "border-border hover:border-primary/30")}
          onClick={() => setActiveSection("tips")}
        >
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-[hsl(var(--accent-learning-tips-from))] to-[hsl(var(--accent-learning-tips-to))] rounded-lg flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <p className="font-bold text-foreground">Success Tips</p>
          </CardContent>
        </Card>

        <Card
          className={"cursor-pointer border-2 transition-all " + (activeSection === "lbs" ? "border-primary/30 shadow-lg" : "border-border hover:border-primary/30")}
          onClick={() => setActiveSection("lbs")}
        >
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-[hsl(var(--accent-learning-docs-from))] to-[hsl(var(--accent-learning-docs-to))] rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <p className="font-bold text-foreground">LBS Documentation</p>
          </CardContent>
        </Card>

        <Card
          className={"cursor-pointer border-2 transition-all " + (activeSection === "products" ? "border-primary/30 shadow-lg" : "border-border hover:border-primary/30")}
          onClick={() => setActiveSection("products")}
        >
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-[hsl(var(--accent-learning-products-from))] to-[hsl(var(--accent-learning-products-to))] rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <p className="font-bold text-foreground">Loan Products</p>
          </CardContent>
        </Card>
      </div>

      {activeSection === "courses" && (
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[hsl(var(--accent-learning-courses-foreground))]" />
              Learning & Enablement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {courses.map((course, i) => {
                const Icon = course.type === "video" ? PlayCircle : FileText
                return (
                  <div key={i} className="p-4 bg-card rounded-lg border-2 border-border hover:border-primary/30 transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-[hsl(var(--accent-learning-courses-foreground))]" />
                        <div>
                          <p className="font-bold text-foreground">{course.title}</p>
                          <p className="text-sm text-muted-foreground">{course.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {course.completed && (
                          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold flex items-center gap-1">
                            <Award className="w-3 h-3" />
                            Completed
                          </span>
                        )}
                        <Button size="sm" variant={course.completed ? "outline" : "default"}>
                          {course.completed ? "Review" : "Start"}
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {activeSection === "tips" && (
        <Card className="border-2 border-[hsl(var(--accent-learning-tips-border))]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[hsl(var(--accent-learning-tips-foreground))]" />
              Partner Success Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border-2 bg-gradient-to-br from-[hsl(var(--accent-tip-1-from))] to-[hsl(var(--accent-tip-1-to))] border-[hsl(var(--accent-tip-1-border))]">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-slate-900" />
                  </div>
                  <div className="flex-1 text-slate-900">
                    <h4 className="font-bold mb-1">Boost Your Conversion Rate</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Your average conversion is 69%. Focus on document completeness at submission - partners with complete docs see 85%+ conversion rates.
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-xl border-2 bg-gradient-to-br from-[hsl(var(--accent-tip-2-from))] to-[hsl(var(--accent-tip-2-to))] border-[hsl(var(--accent-tip-2-border))]">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-slate-900" />
                  </div>
                  <div className="flex-1 text-slate-900">
                    <h4 className="font-bold mb-1">Excellent Processing Speed!</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      You're processing 28% faster than industry average. This gives your clients a competitive edge!
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-xl border-2 bg-gradient-to-br from-[hsl(var(--accent-tip-3-from))] to-[hsl(var(--accent-tip-3-to))] border-[hsl(var(--accent-tip-3-border))]">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-5 h-5 text-slate-900" />
                  </div>
                  <div className="flex-1 text-slate-900">
                    <h4 className="font-bold mb-1">Real Estate Opportunity</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Your Real Estate conversion is 50%. Common issues: incomplete financial docs or mismatched loan amounts.
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-xl border-2 bg-gradient-to-br from-[hsl(var(--accent-tip-4-from))] to-[hsl(var(--accent-tip-4-to))] border-[hsl(var(--accent-tip-4-border))]">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-5 h-5 text-slate-900" />
                  </div>
                  <div className="flex-1 text-slate-900">
                    <h4 className="font-bold mb-1">Climb The Leaderboard</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      You're #4 this month! Just 10 more funded loans to reach top 3 and unlock bonus commissions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {activeSection === "lbs" && (
        <Card className="border-2 border-[hsl(var(--accent-learning-docs-border))]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[hsl(var(--accent-learning-docs-foreground))]" />
              LBS (Lendistry Business Score)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-docs-border))] hover:border-[hsl(var(--accent-learning-docs-foreground))] transition-all">
                <h4 className="font-bold text-foreground mb-2">LBS Overview & Methodology</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">The Lendistry Business Score (LBS) is a proprietary algorithm that evaluates business creditworthiness. Score ranges from 0-850, with 750+ considered excellent.</p>
              </div>
              <div className="p-4 bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-docs-border))] hover:border-[hsl(var(--accent-learning-docs-foreground))] transition-all">
                <h4 className="font-bold text-foreground mb-2">LBS Scoring Factors</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Key factors: Financial Performance (30%) - revenue, profitability, cash flow; Payment History (25%) - loan repayment track record; Business Fundamentals (25%) - industry, time in business, collateral; Growth Metrics (20%) - revenue trend, market expansion.</p>
              </div>
              <div className="p-4 bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-docs-border))] hover:border-[hsl(var(--accent-learning-docs-foreground))] transition-all">
                <h4 className="font-bold text-foreground mb-2">Improving LBS Score</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Ensure clean financial records, maintain consistent payment history, diversify revenue streams, reduce debt-to-income ratio, and demonstrate business growth. Typical improvement takes 60-90 days.</p>
              </div>
              <div className="p-4 bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-docs-border))] hover:border-[hsl(var(--accent-learning-docs-foreground))] transition-all">
                <h4 className="font-bold text-foreground mb-2">Using LBS in Sales</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Present LBS as a diagnostic tool, not a barrier. Use the score breakdown to identify improvement areas with clients. Partners with strong LBS scores get faster approvals and better terms.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {activeSection === "products" && (
        <Card className="border-2 border-[hsl(var(--accent-learning-products-border))]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-[hsl(var(--accent-learning-products-foreground))]" />
              Lendistry Loan Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-products-border))] hover:border-[hsl(var(--accent-learning-products-foreground))] transition-all">
                <h4 className="font-bold text-foreground mb-2">SBA 7(a) Loans</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">The most flexible SBA loan program. Amounts: $30K-$5M. Terms: up to 10 years for working capital, 25 years for real estate. Interest rates: Prime + 2.25-2.75%.</p>
              </div>
              <div className="p-4 bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-products-border))] hover:border-[hsl(var(--accent-learning-products-foreground))] transition-all">
                <h4 className="font-bold text-foreground mb-2">Working Capital Loans</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Short-term financing for cash flow. Amounts: $10K-$1M. Terms: 1-5 years with flexible payment schedules. Interest rates: 6-12%.</p>
              </div>
              <div className="p-4 bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-products-border))] hover:border-[hsl(var(--accent-learning-products-foreground))] transition-all">
                <h4 className="font-bold text-foreground mb-2">Equipment Financing</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Specialized loans with equipment as collateral. Amounts: up to $500K. Terms: 3-7 years matched to equipment life. Interest rates: 5-9%.</p>
              </div>
              <div className="p-4 bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-products-border))] hover:border-[hsl(var(--accent-learning-products-foreground))] transition-all">
                <h4 className="font-bold text-foreground mb-2">Real Estate & Expansion</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Long-term financing for property purchase or facility expansion. Amounts: up to $5M. Terms: up to 25 years. Interest rates: 1-2% above prime.</p>
              </div>
              <div className="p-4 bg-card rounded-lg border-2 border-[hsl(var(--accent-learning-products-border))] hover:border-[hsl(var(--accent-learning-products-foreground))] transition-all">
                <h4 className="font-bold text-foreground mb-2">Product Selection Guide</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Growth/general business = SBA 7(a). Cash flow management = Working Capital. Asset purchase = Equipment Financing. Facility needs = Real Estate.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}`,
  },
  render: () => <LearningCenter />,
};
