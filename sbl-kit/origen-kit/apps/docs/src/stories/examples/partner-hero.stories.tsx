import type { Meta, StoryObj } from "@storybook/react";
import { ArrowRight, CheckCircle, TrendingUp, Zap, Shield } from "lucide-react";
import { Button } from "@origen-kit/ui";

function PartnerHeroPage() {
  const primaryColor = "hsl(var(--brand-from))";
  const secondaryColor = "hsl(var(--brand-to))";

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div
        className="relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 lg:flex-row lg:items-center lg:py-32">
          <div className="flex flex-col space-y-6 text-white lg:flex-1">
            <p className="text-lg font-semibold text-white/90">
              In partnership with Your Organization
            </p>

            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
              Flexible financing tailored to your business.
            </h1>

            <p className="max-w-xl text-lg text-white/90">
              Access SBA, working capital, and equipment financing through a
              simple digital application experience, co-branded with your
              trusted partner.
            </p>

            <p className="max-w-xl text-white/80">
              In production, this section is powered by partner branding config:
              logo, colors, hero copy, and primary call-to-action text.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button className="bg-white text-slate-900 shadow-xl hover:bg-white/90">
                Start your application
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                Learn more
              </Button>
            </div>

            <p className="text-xs text-white/70">
              Powered by <span className="font-semibold">Lendistry Origen</span>
            </p>
          </div>

          <div className="flex flex-row lg:flex-1">
            <div className="relative rounded-2xl border border-white/20 bg-white/10 p-8 text-white shadow-2xl backdrop-blur-lg">
              <h3 className="mb-4 text-2xl font-semibold">Why choose us?</h3>
              <div className="space-y-4">
                {[
                  { icon: Zap, text: "Fast approval process" },
                  { icon: Shield, text: "Secure and trusted" },
                  { icon: TrendingUp, text: "Flexible financing options" },
                  { icon: CheckCircle, text: "Dedicated support team" },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 text-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="text-base">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 space-y-2 text-center">
            <h2 className="text-3xl font-semibold text-slate-900">
              Financing solutions tailored for your business
            </h2>
            <p className="text-sm text-slate-600 sm:text-base">
              Swap in your actual products, eligibility, and copy for your
              program.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "SBA loans",
                description:
                  "Government-backed options with competitive rates and longer terms.",
              },
              {
                title: "Working capital",
                description:
                  "Bridge cash-flow gaps and fund near-term opportunities quickly.",
              },
              {
                title: "Equipment financing",
                description:
                  "Preserve cash on hand while upgrading critical equipment.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
              >
                <div className="mb-4 flex inline-flex h-7 items-center rounded-full bg-slate-900/5 px-3 text-[11px] font-medium text-slate-700">
                  Business lending
                </div>
                <p className="mb-2 text-base font-semibold text-slate-900">
                  {feature.title}
                </p>
                <p className="text-sm text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* CTA Section */}
      <div
        className="py-16"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
        }}
      >
        <div className="mx-auto max-w-3xl space-y-4 px-6 text-center text-white">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="text-sm text-white/85 sm:text-base">
            Apply now and get a decision in as little as 24 hours for completed
            applications.
          </p>
          <Button className="bg-white text-slate-900 shadow-xl hover:bg-white/90">
            Start your application
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
      {/* Footer */}
      <div className="bg-slate-900 py-10 text-center text-white">
        <p className="text-xs text-slate-400 sm:text-sm">
          Powered by <span className="font-semibold">Lendistry Origen</span>.
          Replace this section with your partner&apos;s legal or compliance copy
          as needed.
        </p>
      </div>
    </div>
  );
}

const meta: Meta<typeof PartnerHeroPage> = {
  title: "Examples/Partner Hero",
  parameters: {
    docs: {
      description: {
        component:
          "A branded partner hero page illustrating the production PartnerHero layout using static content.",
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof PartnerHeroPage>;

export const PartnerHero: Story = {
  name: "Partner Hero Page",
  render: () => <PartnerHeroPage />,
};
