import Link from "next/link";
import {
  BarChart3,
  Brain,
  Calendar,
  Check,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function LandingSections() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden px-4 pb-14 pt-14 sm:px-6 md:px-0 md:pb-24 md:pt-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-48 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.10),transparent_55%)]" />
        </div>

        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="inline-flex h-2 w-2 rounded-full bg-primary" />
              Introducing AI-powered study plans
            </div>
            <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl">
              Master the USMLE with{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Intelligent Practice
              </span>
            </h1>
            <p className="mt-5 text-sm text-muted-foreground sm:text-base md:text-lg">
              Stop guessing. Start knowing. Your QBank adapts to weaknesses so you study what matters.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-7">
                <Link href="/register">Get Started</Link>
              </Button>
            </div>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:mt-12 md:grid-cols-3">
            <Card className="border-border bg-card/60 p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold">Adaptive quizzes</div>
                  <div className="mt-1 text-xs text-muted-foreground">Target weak systems automatically.</div>
                </div>
              </div>
            </Card>
            <Card className="border-border bg-card/60 p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Brain className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold">Tutor-style review</div>
                  <div className="mt-1 text-xs text-muted-foreground">Understand every distractor.</div>
                </div>
              </div>
            </Card>
            <Card className="border-border bg-card/60 p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BarChart3 className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold">Clear analytics</div>
                  <div className="mt-1 text-xs text-muted-foreground">Know what to fix next.</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>



      <section id="features" className="px-4 py-16 sm:px-6 md:px-0 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Everything you need to excel</h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              A focused toolkit for USMLE-style practice, review, and progress tracking.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
            <Card className="border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Layers className="h-5 w-5" />
                </span>
                <div className="text-base font-semibold">High-yield QBank</div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Questions built to match real exam feel, with focused explanations.
              </p>
            </Card>
            <Card className="border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div className="text-base font-semibold">AI review workflow</div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Ask “why” until it clicks. Learn the concepts behind the answer.
              </p>
            </Card>
            <Card className="border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Calendar className="h-5 w-5" />
                </span>
                <div className="text-base font-semibold">Study planning</div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Turn mistakes into an actionable plan you can follow daily.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-y border-border bg-muted/30 px-4 py-16 sm:px-6 md:px-0 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">A streamlined workflow</h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              Practice, review, then focus your next session where it matters.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
            <Card className="border-border bg-card p-6">
              <div className="text-sm font-semibold">1) Take a quiz</div>
              <p className="mt-2 text-sm text-muted-foreground">Start a timed or tutor mode attempt.</p>
            </Card>
            <Card className="border-border bg-card p-6">
              <div className="text-sm font-semibold">2) Review deeply</div>
              <p className="mt-2 text-sm text-muted-foreground">Compare answers and understand distractors.</p>
            </Card>
            <Card className="border-border bg-card p-6">
              <div className="text-sm font-semibold">3) Improve fast</div>
              <p className="mt-2 text-sm text-muted-foreground">Your next set targets your weakest topics.</p>
            </Card>
          </div>
        </div>
      </section>

      <section id="pricing" className="px-4 py-16 sm:px-6 md:px-0 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Simple, transparent pricing</h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">Choose the plan that matches your timeline.</p>
          </div>

          <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:mt-10 md:grid-cols-2">
            <Card className="border-border bg-card p-7">
              <div className="text-sm font-semibold">Annual</div>
              <div className="mt-3 flex items-baseline gap-2">
                <div className="text-4xl font-bold">$100</div>
                <div className="text-sm text-muted-foreground">/year</div>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> One Step QBank
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Study planner
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Performance analytics
                </li>
              </ul>
              <Button asChild className="mt-7 w-full">
                <Link href="/register">Get started</Link>
              </Button>
            </Card>

            <Card className="border-border bg-card p-7">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Combo</div>
                <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Popular</div>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <div className="text-4xl font-bold">$150</div>
                <div className="text-sm text-muted-foreground">/year</div>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> All QBanks
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Priority support
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Advanced analytics
                </li>
              </ul>
              <Button asChild className="mt-7 w-full">
                <Link href="/register">Get started</Link>
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}

