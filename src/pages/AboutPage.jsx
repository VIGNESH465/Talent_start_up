import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Code2,
  Compass,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { TECH_STACK_TABLE } from '@/data/recruitmentData';

const PILLARS = [
  {
    icon: Compass,
    title: 'Candidate-First Clarity',
    description:
      'Every applicant deserves timely updates, honest expectations, and a straightforward application workflow.',
  },
  {
    icon: ShieldCheck,
    title: 'Structured & Bias-Aware',
    description:
      'Consistent role rubrics and validated input forms keep screening objective and comparable across interviewers.',
  },
  {
    icon: Users,
    title: 'Cross-Team Alignment',
    description:
      'Recruiters, department leads, and HR partners share one source of truth for open roles and hiring velocity.',
  },
];

export function AboutPage() {
  return (
    <div className="container space-y-16 py-12 lg:py-16">
      {/* Header */}
      <section className="max-w-3xl space-y-4">
        <Badge>About TalentBridge</Badge>
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Built to make employee recruitment organized, transparent, and human.
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          TalentBridge is a modern recruitment front-end application designed to simplify
          how growing organizations showcase open roles, measure hiring performance, and
          collect structured feedback from both candidates and hiring teams.
        </p>
      </section>

      {/* Core Pillars */}
      <section className="grid gap-6 md:grid-cols-3">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <Card key={pillar.title}>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Mission & Metrics Banner */}
      <section className="grid items-center gap-8 rounded-2xl border bg-card p-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Award className="h-4 w-4" />
            <span>Our Mission</span>
          </div>
          <h2 className="font-heading text-2xl font-bold text-foreground">
            Replace scattered spreadsheets and opaque hiring stages with one cohesive portal.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Whether an organization hires five specialists a year or fifty engineers a
            quarter, the front-end experience sets the tone for employer brand. Our clean
            layout keeps navigation effortless across Home, About, Process, Comments, and
            Contact.
          </p>
          <div className="pt-2">
            <Button asChild>
              <Link to="/process">
                See the Hiring Process <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          {[
            { stat: '5 Pages', label: 'Focused Navigation' },
            { stat: '100%', label: 'Schema Validated Forms' },
            { stat: '< 1s', label: 'Vite HMR & Route Switch' },
            { stat: '11 Tools', label: 'Modern Frontend Stack' },
          ].map((box) => (
            <div
              key={box.label}
              className="rounded-xl border bg-background p-5 text-center"
            >
              <div className="font-heading text-2xl font-bold text-primary">
                {box.stat}
              </div>
              <div className="mt-1 text-xs font-medium text-muted-foreground">
                {box.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack Table */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <Code2 className="h-4 w-4" />
              <span>Frontend Architecture</span>
            </div>
            <h2 className="mt-1 font-heading text-2xl font-bold text-foreground">
              Technology Stack & Why We Use It
            </h2>
          </div>
          <Badge variant="outline" className="w-fit gap-1.5">
            <Layers className="h-3.5 w-3.5" /> Production-Ready React Stack
          </Badge>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b bg-muted/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 py-3.5">Technology</th>
                  <th className="px-6 py-3.5">Why We Use It</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {TECH_STACK_TABLE.map((row) => (
                  <tr key={row.tech} className="transition-colors hover:bg-muted/30">
                    <td className="px-6 py-3.5 font-semibold text-foreground">
                      {row.tech}
                    </td>
                    <td className="px-6 py-3.5 text-muted-foreground">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </div>
  );
}
