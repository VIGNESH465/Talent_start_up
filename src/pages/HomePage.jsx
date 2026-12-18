import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  DEPARTMENT_DISTRIBUTION,
  FEATURED_OPENINGS,
  HIRING_PIPELINE_DATA,
} from '@/data/recruitmentData';

const METRICS = [
  {
    label: 'Active Openings',
    value: '43',
    change: '+12% this month',
    icon: Briefcase,
  },
  {
    label: 'Qualified Applicants',
    value: '1,275',
    change: '+18% vs. last quarter',
    icon: Users,
  },
  {
    label: 'Avg. Time to Hire',
    value: '19 Days',
    change: '6 days faster',
    icon: Clock,
  },
  {
    label: 'Offer Acceptance',
    value: '94.2%',
    change: 'Industry top tier',
    icon: TrendingUp,
  },
];

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  const departments = ['All', 'Engineering', 'Operations', 'People & HR', 'Design'];

  const filteredOpenings = useMemo(() => {
    return FEATURED_OPENINGS.filter((role) => {
      const matchesDept =
        selectedDepartment === 'All' || role.department === selectedDepartment;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        role.title.toLowerCase().includes(q) ||
        role.location.toLowerCase().includes(q) ||
        role.department.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [searchQuery, selectedDepartment]);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-card to-background">
        <div className="container py-16 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <Badge className="gap-1.5 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5" />
                Structured Employee Recruitment Portal
              </Badge>
              <h1 className="font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                Hire the right talent with clarity, speed, and confidence.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                TalentBridge connects hiring managers, recruiters, and candidates in one
                clean interface. Track hiring pipelines, review structured feedback, and
                guide applicants from first application to final offer.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button asChild size="lg">
                  <Link to="/process">
                    Explore How It Works <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/comments">Read Community Comments</Link>
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Role-based workflows
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Real-time pipeline analytics
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Validated intake forms
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card className="border-border/80 shadow-md">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base">Recruitment Velocity</CardTitle>
                      <CardDescription>6-month candidate funnel overview</CardDescription>
                    </div>
                    <Badge variant="success">+24% QoQ</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={HIRING_PIPELINE_DATA}
                        margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="applicantsFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#059669" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="interviewsFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#059669" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748b" />
                        <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '8px',
                            border: '1px solid #e2e8f0',
                            fontSize: '12px',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="applicants"
                          name="Applicants"
                          stroke="#059669"
                          strokeWidth={2}
                          fill="url(#applicantsFill)"
                        />
                        <Area
                          type="monotone"
                          dataKey="interviews"
                          name="Interviews"
                          stroke="#059669"
                          strokeWidth={2}
                          fill="url(#interviewsFill)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Metrics */}
      <section className="container">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.label}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">
                      {item.label}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between">
                    <span className="font-heading text-2xl font-bold text-foreground">
                      {item.value}
                    </span>
                    <span className="text-xs font-medium text-emerald-700">
                      {item.change}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Hiring Analytics + Department Breakdown */}
      <section className="container">
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>Department Hiring Breakdown</CardTitle>
              <CardDescription>
                Open requisitions compared against completed hires across teams
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={DEPARTMENT_DISTRIBUTION}
                    margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="department" tick={{ fontSize: 12 }} stroke="#64748b" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '8px',
                        border: '1px solid #e2e8f0',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="filled" name="Roles Filled" fill="#059669" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="openRoles" name="Open Roles" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="flex flex-col justify-between lg:col-span-5">
            <CardHeader>
              <CardTitle>Why Teams Choose TalentBridge</CardTitle>
              <CardDescription>
                Designed for streamlined hiring operations and clear candidate journeys.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  title: 'Consistent Evaluation Rubrics',
                  desc: 'Standardized scorecards ensure every candidate is assessed fairly.',
                },
                {
                  title: 'Transparent Stage Tracking',
                  desc: 'Applicants and recruiters always know the current status and next milestone.',
                },
                {
                  title: 'API-Ready Architecture',
                  desc: 'Built with Axios and validated schemas so backend integration is effortless.',
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-lg border bg-background p-4"
                >
                  <p className="text-sm font-semibold text-foreground">{feature.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {feature.desc}
                  </p>
                </div>
              ))}
              <Button asChild variant="outline" className="w-full">
                <Link to="/about">
                  Learn About Our Architecture <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Open Positions Explorer */}
      <section className="container space-y-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Featured Open Positions
            </h2>
            <p className="text-sm text-muted-foreground">
              Filter live roles by department or keyword to preview the candidate portal.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search roles or locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              aria-label="Search open positions"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {departments.map((dept) => (
            <Button
              key={dept}
              size="sm"
              variant={selectedDepartment === dept ? 'default' : 'outline'}
              onClick={() => setSelectedDepartment(dept)}
            >
              {dept}
            </Button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredOpenings.length > 0 ? (
            filteredOpenings.map((role) => (
              <Card key={role.id} className="transition-shadow hover:shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Badge variant="secondary" className="mb-2">
                        {role.department}
                      </Badge>
                      <h3 className="font-heading text-lg font-bold text-foreground">
                        {role.title}
                      </h3>
                    </div>
                    <Badge variant={role.status === 'Urgent' ? 'warning' : 'success'}>
                      {role.status}
                    </Badge>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {role.location}
                    </span>
                    <span>{role.type}</span>
                    <span className="font-semibold text-foreground">{role.salary}</span>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t pt-4">
                    <span className="text-xs text-muted-foreground">
                      {role.applicants} candidates in pipeline
                    </span>
                    <Button asChild size="sm" variant="outline">
                      <Link to="/contact">
                        Inquire / Apply <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="md:col-span-2">
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                No matching roles found. Try clearing your filter or search query.
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
