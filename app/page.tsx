"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Check,
  X,
  AlertCircle,
  BarChart3,
  Users,
  Target,
  Map,
  Lightbulb,
  FileText,
  Compass,
  Clock,
  Shield,
  MessageSquare,
  Layers,
  TrendingUp,
  Zap,
  Brain,
  CircleCheck,
  Shuffle,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// ============================================================================
// CONFIGURATION
// ============================================================================

const CALENDLY_URL = "https://calendly.com/your-link";

// ============================================================================
// ANIMATION COMPONENTS
// ============================================================================

function FadeInSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ============================================================================
// SECTION 1: STICKY HEADER
// ============================================================================

function Header() {
  const navItems = [
    { label: "Outcomes", href: "#outcomes" },
    { label: "Process", href: "#process" },
    { label: "Deliverables", href: "#deliverables" },
    { label: "Proof", href: "#proof" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#" className="font-display text-xl text-foreground">
          SaaS Retention Review
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <Button asChild size="sm">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              Book a Call
            </a>
          </Button>
        </nav>
        <Button asChild size="sm" className="md:hidden">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Book a Call
          </a>
        </Button>
      </div>
    </header>
  );
}

// ============================================================================
// SECTION 2: HERO
// ============================================================================

function Hero() {
  const benefits = [
    "Know exactly what drives retention in your product",
    "Stop building features that do not move metrics",
    "Gain a roadmap your team can execute with confidence",
  ];

  const chips = [
    "SaaS",
    "Amazon ads automation",
    "AI tooling",
    "Retention analytics",
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-muted/50 to-background pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeInSection>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-4xl leading-tight text-foreground md:text-5xl lg:text-6xl">
              Turn Retention Chaos Into a Clear Product Roadmap
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              An 8 to 12 week diagnostic and roadmap engagement that replaces
              gut-feel decisions with evidence-based product strategy. No
              full-time hire required.
            </p>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <ul className="mx-auto mt-8 flex max-w-xl flex-col gap-3 md:mt-10">
            {benefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-3 text-foreground">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </FadeInSection>

        <FadeInSection delay={0.2}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Book a Call
                <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#deliverables">See Deliverables</a>
            </Button>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.3}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
            <span className="rounded-full border border-border bg-card px-4 py-1.5">
              For SaaS teams $500K to $5M ARR
            </span>
            <span className="rounded-full border border-border bg-card px-4 py-1.5">
              Built for bootstrapped founders
            </span>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.4}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {chips.map((chip) => (
              <Badge key={chip} variant="secondary" className="text-xs">
                {chip}
              </Badge>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 3: PROBLEM
// ============================================================================

function Problem() {
  const symptoms = [
    {
      icon: Shuffle,
      text: "Roadmap shifts weekly based on the loudest voice",
    },
    {
      icon: AlertCircle,
      text: "Engineers ship features, but metrics stay flat",
    },
    {
      icon: Brain,
      text: "Every decision depends on you, the founder",
    },
    {
      icon: BarChart3,
      text: "Analytics exist but no one trusts them",
    },
    {
      icon: Users,
      text: "User interviews happen but insights disappear",
    },
  ];

  const comparisons = [
    {
      before: "Gut-feel roadmaps",
      after: "Evidence-backed priorities",
    },
    {
      before: "Feature factory mentality",
      after: "Retention-driven development",
    },
    {
      before: "Founder as bottleneck",
      after: "Team with decision clarity",
    },
    {
      before: "Wasted engineering cycles",
      after: "Focused, high-impact work",
    },
  ];

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeInSection>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              You Have Data. You Have Opinions. You Do Not Have Clarity.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Bootstrapped SaaS founders face a unique challenge: too many
              signals, not enough signal processing. Feature requests pile up.
              Churn feels random. The roadmap changes every week.
            </p>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {symptoms.map((symptom, i) => (
              <Card key={i} className="border-border bg-card">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <symptom.icon className="h-8 w-8 text-accent" />
                  <p className="mt-3 text-sm text-foreground">{symptom.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </FadeInSection>

        <FadeInSection delay={0.2}>
          <div className="mt-14">
            <Card className="overflow-hidden border-border">
              <div className="grid md:grid-cols-2">
                <div className="border-b border-border bg-muted/50 p-6 md:border-b-0 md:border-r">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    What you are doing now
                  </h3>
                  <ul className="space-y-3">
                    {comparisons.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-foreground"
                      >
                        <X className="h-4 w-4 shrink-0 text-red-500" />
                        <span>{item.before}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-card p-6">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                    What changes after
                  </h3>
                  <ul className="space-y-3">
                    {comparisons.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-foreground"
                      >
                        <Check className="h-4 w-4 shrink-0 text-accent" />
                        <span>{item.after}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 4: OUTCOMES
// ============================================================================

function Outcomes() {
  const outcomes = [
    {
      icon: Target,
      title: "Retention driver clarity",
      description:
        "Understand exactly which behaviors, features, and moments drive retention in your product. No guessing.",
    },
    {
      icon: Users,
      title: "ICP and cohort clarity",
      description:
        "Know which customer segments retain best, spend most, and should inform your roadmap priorities.",
    },
    {
      icon: Zap,
      title: "What to stop building",
      description:
        "A clear list of features and investments that are not moving the needle. Free up engineering capacity.",
    },
    {
      icon: Map,
      title: "Prioritized roadmap",
      description:
        "A 6 to 12 month roadmap built on evidence, not opinions. Sequenced for maximum retention impact.",
    },
    {
      icon: Lightbulb,
      title: "Confidence and alignment",
      description:
        "Your team leaves with a shared understanding of what matters and why. Decisions become easier.",
    },
  ];

  return (
    <section id="outcomes" className="bg-muted/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeInSection>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Measurable Outcomes You Walk Away With
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              This is not a strategy deck that sits in a folder. You get
              actionable artifacts that change how you make product decisions.
            </p>
          </div>
        </FadeInSection>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((outcome, i) => (
            <FadeInSection key={i} delay={0.1 * i}>
              <Card className="h-full border-border bg-card">
                <CardHeader>
                  <outcome.icon className="h-10 w-10 text-accent" />
                  <CardTitle className="mt-4 text-lg">
                    {outcome.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{outcome.description}</p>
                </CardContent>
              </Card>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 5: PROCESS (8-12 WEEKS)
// ============================================================================

function Process() {
  const phases = [
    {
      number: "01",
      title: "Signal and Data Intake",
      timeline: "Weeks 1-2",
      inputs: ["Analytics access", "Customer data exports", "Existing research"],
      activities: [
        "Data audit and cleanup",
        "Cohort analysis setup",
        "Retention curve mapping",
      ],
      outputs: [
        "Data quality report",
        "Initial retention metrics baseline",
        "Research plan",
      ],
    },
    {
      number: "02",
      title: "User Discovery and Synthesis",
      timeline: "Weeks 3-5",
      inputs: ["Customer segments", "Interview scheduling", "Support tickets"],
      activities: [
        "20+ user interviews",
        "Jobs-to-be-done mapping",
        "Pain point synthesis",
      ],
      outputs: [
        "Interview synthesis deck",
        "Jobs-to-be-done framework",
        "Top problems list",
      ],
    },
    {
      number: "03",
      title: "Diagnosis and Opportunity Mapping",
      timeline: "Weeks 6-8",
      inputs: ["All research artifacts", "Team input sessions", "Competitive context"],
      activities: [
        "Root cause analysis",
        "Opportunity scoring",
        "Impact estimation",
      ],
      outputs: [
        "Retention driver analysis",
        "Opportunity backlog",
        "Experiment candidates",
      ],
    },
    {
      number: "04",
      title: "Roadmap and Decision System Handoff",
      timeline: "Weeks 9-12",
      inputs: ["All prior deliverables", "Team capacity data", "Business constraints"],
      activities: [
        "Roadmap construction",
        "Decision framework setup",
        "Team alignment sessions",
      ],
      outputs: [
        "6 month prioritized roadmap",
        "12 to 24 month strategic roadmap",
        "Decision system and templates",
      ],
    },
  ];

  return (
    <section id="process" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeInSection>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              A Proven 8 to 12 Week Process
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Four distinct phases take you from signal chaos to actionable
              clarity. Each phase builds on the last.
            </p>
          </div>
        </FadeInSection>

        {/* Timeline visual */}
        <FadeInSection delay={0.1}>
          <div className="relative mt-14">
            {/* Horizontal line for desktop */}
            <div className="absolute left-0 right-0 top-6 hidden h-0.5 bg-border lg:block" />

            <div className="grid gap-8 lg:grid-cols-4">
              {phases.map((phase, i) => (
                <div key={i} className="relative">
                  {/* Timeline dot */}
                  <div className="mb-4 flex items-center gap-3 lg:flex-col lg:items-start">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-accent bg-background text-sm font-bold text-accent">
                      {phase.number}
                    </div>
                    <Badge variant="secondary" className="lg:mt-3">
                      {phase.timeline}
                    </Badge>
                  </div>

                  <Card className="border-border bg-card">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">{phase.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                      <div>
                        <p className="mb-2 font-medium text-muted-foreground">
                          Inputs
                        </p>
                        <ul className="space-y-1">
                          {phase.inputs.map((input, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-foreground"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              {input}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-2 font-medium text-muted-foreground">
                          Activities
                        </p>
                        <ul className="space-y-1">
                          {phase.activities.map((activity, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-foreground"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-2 font-medium text-muted-foreground">
                          Outputs
                        </p>
                        <ul className="space-y-1">
                          {phase.outputs.map((output, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-foreground"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                              {output}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 6: DELIVERABLES
// ============================================================================

function Deliverables() {
  const deliverables = [
    {
      icon: BarChart3,
      title: "Retention Driver Analysis Summary",
      description:
        "A comprehensive breakdown of which behaviors, features, and touchpoints correlate with long-term retention.",
    },
    {
      icon: Users,
      title: "ICP and Cohort Map",
      description:
        "Visual segmentation of your customer base with retention rates, revenue contribution, and priority scores.",
    },
    {
      icon: AlertCircle,
      title: "Top Burning Problems List",
      description:
        "The 5 to 10 most critical problems your users face, ranked by frequency and impact, with supporting evidence.",
    },
    {
      icon: Lightbulb,
      title: "Opportunity and Experiment Backlog",
      description:
        "A prioritized list of product opportunities with effort estimates, expected impact, and experiment designs.",
    },
    {
      icon: Map,
      title: "6 Month Prioritized Roadmap",
      description:
        "A sequenced, evidence-backed roadmap ready for execution. Includes dependencies and milestones.",
    },
    {
      icon: Compass,
      title: "12 to 24 Month Strategic Roadmap",
      description:
        "Longer-term product vision with strategic bets, positioning moves, and growth levers.",
    },
    {
      icon: FileText,
      title: "Decision System and Templates",
      description:
        "A reusable framework for making product decisions after the engagement ends. Includes meeting cadences.",
    },
  ];

  const checklist = [
    "Retention driver analysis document",
    "Customer segmentation and ICP map",
    "Prioritized problem list with evidence",
    "Opportunity backlog with experiment designs",
    "6 month actionable roadmap",
    "12 to 24 month strategic roadmap",
    "Decision framework and templates",
    "All interview transcripts and synthesis",
    "Data analysis workbooks",
  ];

  return (
    <section id="deliverables" className="bg-muted/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeInSection>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              A Premium Deliverables Package
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              You do not get a slide deck. You get a complete system for making
              better product decisions.
            </p>
          </div>
        </FadeInSection>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((item, i) => (
            <FadeInSection key={i} delay={0.05 * i}>
              <Card className="h-full border-border bg-card">
                <CardHeader>
                  <item.icon className="h-8 w-8 text-accent" />
                  <CardTitle className="mt-3 text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection delay={0.3}>
          <Card className="mt-14 border-accent/20 bg-accent/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Layers className="h-5 w-5 text-accent" />
                What You Will Have in Your Hands
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                {checklist.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <CircleCheck className="h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeInSection>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 7: PROOF
// ============================================================================

function Proof() {
  const proofBlocks = [
    {
      metric: "68%",
      label: "adoption on a new feature",
      description:
        "Identified an overlooked workflow gap. The resulting feature achieved 68% adoption within 60 days and increased 90-day retention by 3x for that cohort.",
    },
    {
      metric: "Clarity",
      label: "on activation diagnosis",
      description:
        "Discovered that users who completed a specific 3-step flow in the first session retained at 4x the rate. Roadmap was rebuilt around that insight.",
    },
    {
      metric: "Owner-minded",
      label: "approach across sectors",
      description:
        "Experience spans SaaS, deep tech, and consumer products. Every engagement is approached as if your capital was on the line. Because it is.",
    },
  ];

  return (
    <section id="proof" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeInSection>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Evidence That This Works
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Real outcomes from real engagements. No fluff.
            </p>
          </div>
        </FadeInSection>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {proofBlocks.map((block, i) => (
            <FadeInSection key={i} delay={0.1 * i}>
              <Card className="h-full border-border bg-card">
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-accent">
                    {block.metric}
                  </div>
                  <div className="mt-1 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                    {block.label}
                  </div>
                  <p className="mt-4 text-sm text-foreground">
                    {block.description}
                  </p>
                </CardContent>
              </Card>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection delay={0.3}>
          <Card className="mt-14 border-border bg-muted/30">
            <CardContent className="p-8">
              <blockquote className="text-center">
                <p className="text-lg italic text-foreground">
                  &quot;We had analytics. We had opinions. We did not have a path
                  forward. After this engagement, our entire team understood what
                  to build and why. Retention improved 40% in two quarters.&quot;
                </p>
                <footer className="mt-4 text-sm text-muted-foreground">
                  Founder, B2B SaaS
                </footer>
              </blockquote>
            </CardContent>
          </Card>
        </FadeInSection>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 8: WHO IT IS FOR / NOT FOR
// ============================================================================

function WhoIsItFor() {
  const notFor = [
    "Under $500K ARR (not enough signal yet)",
    "No users or no retention data",
    "Already have a mature product org",
    "Want execution, not diagnosis and roadmap",
  ];

  const isFor = [
    "Founder feels bottlenecked on product decisions",
    "Team is shipping but unsure if it matters",
    "Retention has stagnated or feels random",
    "Need capital-efficient clarity, fast",
  ];

  return (
    <section className="bg-muted/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeInSection>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Is This Right for You?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              This engagement is not for everyone. Here is how to know.
            </p>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <Card className="border-red-200 bg-red-50/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-red-700">
                  <X className="h-5 w-5" />
                  Not a Good Fit If...
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {notFor.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-accent/30 bg-accent/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-accent">
                  <Check className="h-5 w-5" />
                  A Great Fit If...
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {isFor.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 9: PRICING
// ============================================================================

function Pricing() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeInSection>
          <Card className="mx-auto max-w-3xl border-accent/20 bg-gradient-to-br from-accent/5 to-transparent">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <Badge variant="secondary" className="mb-4">
                  Investment
                </Badge>
                <div className="font-display text-5xl text-foreground md:text-6xl">
                  $30,000
                </div>
                <p className="mt-2 text-muted-foreground">
                  Fixed price. 8 to 12 weeks. Complete package.
                </p>
              </div>

              <div className="mt-10 space-y-6">
                <div className="rounded-lg bg-muted/50 p-4">
                  <h3 className="flex items-center gap-2 font-semibold text-foreground">
                    <Shield className="h-5 w-5 text-accent" />
                    Decision Insurance
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    What is the cost of building the wrong feature for 6 months?
                    Two engineers at $200K each, fully loaded, burning on the
                    wrong priority. That is $200K in wasted capital. This
                    engagement costs 15% of that mistake.
                  </p>
                </div>

                <div className="rounded-lg bg-muted/50 p-4">
                  <h3 className="flex items-center gap-2 font-semibold text-foreground">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    Capital Protection
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Bootstrapped founders cannot afford to waste runway. This is
                    not a cost. It is capital protection and a forcing function
                    for clarity.
                  </p>
                </div>
              </div>

              <div className="mt-10 flex justify-center">
                <Button asChild size="lg">
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a Call
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </FadeInSection>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 10: FAQ
// ============================================================================

function FAQ() {
  const faqs = [
    {
      question: "How long does the engagement take?",
      answer:
        "8 to 12 weeks from kickoff to final deliverables handoff. The timeline depends on data availability and scheduling for user interviews. Most engagements complete in 10 weeks.",
    },
    {
      question: "What access do you need?",
      answer:
        "Analytics platform access (read only), ability to schedule user interviews, access to existing research and documentation, and regular check-ins with the founder or product owner.",
    },
    {
      question: "How do you handle data privacy?",
      answer:
        "All data is handled under NDA. User interviews are conducted with consent. We never store raw customer data. Deliverables are sanitized and owned entirely by you.",
    },
    {
      question: "What if our analytics are messy?",
      answer:
        "That is common. Phase 1 includes a data audit and cleanup recommendations. We work with what you have and identify gaps. Messy data is a symptom, not a blocker.",
    },
    {
      question: "What if we do not have enough users for interviews?",
      answer:
        "If you have at least 50 active users, we can proceed. For very early stage products (under $500K ARR), this engagement may not be the right fit yet.",
    },
    {
      question: "Do you execute the roadmap?",
      answer:
        "No. This engagement is diagnostic and strategic. We deliver the roadmap and decision system. Your team executes. If you need ongoing support, we can discuss follow-on options.",
    },
    {
      question: "What happens after the engagement ends?",
      answer:
        "You receive all deliverables, templates, and frameworks. You own them completely. Optional: a 90-day follow-up check-in is included to review progress and adjust.",
    },
    {
      question: "How is this different from hiring a PM?",
      answer:
        "A PM hire takes 3 to 6 months to ramp and costs $150K or more annually. This gives you a complete diagnostic and roadmap in 10 weeks for a fraction of that investment. And no ongoing payroll.",
    },
    {
      question: "Can we do this as a team or group engagement?",
      answer:
        "Yes. We can structure sessions to include your leadership team, engineers, or investors. Alignment sessions are part of Phase 4 handoff.",
    },
    {
      question: "What is the time commitment from our side?",
      answer:
        "Expect 2 to 4 hours per week from the primary stakeholder. This includes kickoff, check-ins, interview coordination, and alignment sessions.",
    },
  ];

  return (
    <section id="faq" className="bg-muted/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeInSection>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Get answers to common questions about the engagement.
            </p>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <div className="mx-auto mt-14 max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-foreground">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 11: FINAL CTA
// ============================================================================

function FinalCTA() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeInSection>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Stop Guessing. Start Building What Matters.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              In 8 to 12 weeks, replace signal chaos with a clear, evidence-backed
              roadmap your team can execute with confidence.
            </p>

            <div className="mt-10">
              <Button asChild size="lg">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a Call
                  <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
            </div>

            <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Limited engagements per quarter
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 12: FOOTER
// ============================================================================

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:flex-row md:gap-4">
            <span className="font-display text-lg text-foreground">
              SaaS Retention Review
            </span>
            <span className="text-sm text-muted-foreground">
              © {currentYear} All rights reserved.
            </span>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <a href="#outcomes" className="hover:text-foreground">
              Outcomes
            </a>
            <a href="#process" className="hover:text-foreground">
              Process
            </a>
            <a href="#deliverables" className="hover:text-foreground">
              Deliverables
            </a>
            <a href="#proof" className="hover:text-foreground">
              Proof
            </a>
            <a href="#faq" className="hover:text-foreground">
              FAQ
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Problem />
      <Outcomes />
      <Process />
      <Deliverables />
      <Proof />
      <WhoIsItFor />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
