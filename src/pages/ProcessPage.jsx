import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HelpCircle,
  MessageSquare,
  Send,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const CANDIDATE_STEPS = [
  {
    step: '01',
    icon: FileText,
    title: 'Explore Open Roles',
    desc: 'Use the Home page search bar and department filters to locate positions aligned with your background and preferred location.',
  },
  {
    step: '02',
    icon: Send,
    title: 'Submit Your Application Inquiry',
    desc: 'Head to the Contact page to send your role interest, portfolio link, or application message through our validated intake form.',
  },
  {
    step: '03',
    icon: CalendarCheck,
    title: 'Screening & Structured Interviews',
    desc: 'Shortlisted candidates receive clear stage timelines covering the intro call, practical skills review, and team conversation.',
  },
  {
    step: '04',
    icon: UserCheck,
    title: 'Decision & Onboarding',
    desc: 'Finalists receive a transparent offer breakdown, onboarding checklist, and can share their experience on the Comments page.',
  },
];

const RECRUITER_STEPS = [
  {
    step: '01',
    icon: ClipboardCheck,
    title: 'Monitor Pipeline Metrics',
    desc: 'Review monthly applicant volume, interview conversion, and department hiring progress directly from the Home dashboard charts.',
  },
  {
    step: '02',
    icon: Users,
    title: 'Coordinate Panel Reviews',
    desc: 'Align hiring managers around consistent evaluation criteria so every candidate is reviewed with the same rubric.',
  },
  {
    step: '03',
    icon: MessageSquare,
    title: 'Collect Experience Feedback',
    desc: 'Track candidate and hiring manager observations on the Comments page to spot bottlenecks and improve communication.',
  },
  {
    step: '04',
    icon: CheckCircle2,
    title: 'Connect Backend Endpoints',
    desc: 'Set VITE_API_BASE_URL to connect the pre-configured Axios client in src/services/api.js to your production database.',
  },
];

const FAQS = [
  {
    q: 'How do candidates track or ask about an application?',
    a: 'Candidates can select "Candidate Inquiry" on the Contact page and include the role title. All submissions are validated client-side with Zod before dispatch.',
  },
  {
    q: 'Can anyone post feedback on the Comments page?',
    a: 'Yes. Both candidates and hiring team members can submit a rating, role label, and comment. The form checks name, role, category, and message length before publishing.',
  },
  {
    q: 'Is a backend server required to run this frontend?',
    a: 'No. The Axios service layer includes realistic mock fallbacks when no backend URL is configured, so every form and dashboard works out-of-the-box.',
  },
  {
    q: 'How is data accuracy ensured in the forms?',
    a: 'Every form uses React Hook Form paired with Zod schemas, providing instant inline error messages if a required field or email format is invalid.',
  },
];

function StepGrid({ steps }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {steps.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.step} className="relative overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-heading text-2xl font-extrabold text-muted-foreground/30">
                  {item.step}
                </span>
              </div>
              <CardTitle className="pt-2 text-lg">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export function ProcessPage() {
  return (
    <div className="container space-y-14 py-12 lg:py-16">
      {/* Header */}
      <section className="max-w-3xl space-y-4">
        <Badge>Process & How to Use</Badge>
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          A clear, step-by-step guide for candidates and hiring teams.
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Switch between the Candidate and Recruiter tabs below to see how TalentBridge
          works from initial job discovery through final feedback.
        </p>
      </section>

      {/* Interactive Tabs */}
      <section>
        <Tabs defaultValue="candidates" className="space-y-6">
          <TabsList>
            <TabsTrigger value="candidates">For Candidates</TabsTrigger>
            <TabsTrigger value="recruiters">For Recruiters & HR</TabsTrigger>
          </TabsList>

          <TabsContent value="candidates">
            <StepGrid steps={CANDIDATE_STEPS} />
          </TabsContent>

          <TabsContent value="recruiters">
            <StepGrid steps={RECRUITER_STEPS} />
          </TabsContent>
        </Tabs>
      </section>

      {/* Quick Usage Checklist + FAQ */}
      <section className="grid gap-8 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Quick Navigation Checklist</CardTitle>
            <CardDescription>
              Where to go for each task in the application
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              { page: 'Home', desc: 'View hiring charts & filter open roles' },
              { page: 'About', desc: 'Review mission & full frontend tech stack' },
              { page: 'Process & How to Use', desc: 'Follow role-specific step-by-step guides' },
              { page: 'Comments', desc: 'Read & submit verified hiring feedback' },
              { page: 'Contact', desc: 'Reach recruiting support or request a demo' },
            ].map((item) => (
              <div
                key={item.page}
                className="flex items-start gap-2.5 rounded-lg border bg-background p-3"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div>
                  <span className="font-semibold text-foreground">{item.page}:</span>{' '}
                  <span className="text-muted-foreground">{item.desc}</span>
                </div>
              </div>
            ))}
            <div className="pt-2">
              <Button asChild className="w-full">
                <Link to="/contact">
                  Start an Application Inquiry <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader>
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary" />
              <CardTitle>Frequently Asked Questions</CardTitle>
            </div>
            <CardDescription>
              Common questions about using the recruitment portal
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq, idx) => (
                <AccordionItem key={faq.q} value={`faq-${idx}`}>
                  <AccordionTrigger>{faq.q}</AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
