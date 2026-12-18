import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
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
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { submitContactInquiry } from '@/services/api';

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  organization: z.string().trim().optional(),
  inquiryType: z.enum([
    'Candidate Inquiry',
    'Employer / Recruiter Demo',
    'Technical Support',
    'General Question',
  ]),
  message: z
    .string()
    .trim()
    .min(15, 'Please include at least 15 characters in your message.')
    .max(1000, 'Message cannot exceed 1000 characters.'),
});

export function ContactPage() {
  const [receipt, setReceipt] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      organization: '',
      inquiryType: 'Candidate Inquiry',
      message: '',
    },
  });

  async function onSubmit(values) {
    setErrorMsg(null);
    setReceipt(null);
    try {
      const response = await submitContactInquiry(values);
      setReceipt(response);
      reset();
    } catch (err) {
      setErrorMsg(err.message || 'Submission failed.');
    }
  }

  return (
    <div className="container space-y-12 py-12 lg:py-16">
      <section className="max-w-2xl space-y-3">
        <Badge>Contact Us</Badge>
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Connect with our recruitment team.
        </h1>
        <p className="text-base text-muted-foreground">
          Have a question about an open position, want to walk through our hiring workflow,
          or need integration support? Send us a message below.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Info Cards */}
        <div className="space-y-4 lg:col-span-5">
          {[
            {
              icon: Mail,
              title: 'Email Support',
              detail: 'hello@talentbridge.app',
              sub: 'Candidate & employer inquiries',
            },
            {
              icon: Phone,
              title: 'Recruiting Desk',
              detail: '+1 (512) 555-0194',
              sub: 'Mon–Fri, 9:00 AM – 6:00 PM CST',
            },
            {
              icon: MapPin,
              title: 'Headquarters',
              detail: '400 Congress Ave, Austin, TX',
              sub: 'Hybrid & remote-friendly teams',
            },
            {
              icon: Clock,
              title: 'Typical Response Time',
              detail: 'Within 1 business day',
              sub: 'Priority routing for active candidates',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title}>
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {item.title}
                    </p>
                    <p className="font-heading text-base font-bold text-foreground">
                      {item.detail}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.sub}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-7">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <CardTitle>Send an Inquiry</CardTitle>
              </div>
              <CardDescription>
                Handled with React Hook Form, validated with Zod, and dispatched via Axios.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      placeholder="Alex Morgan"
                      {...register('fullName')}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-destructive">{errors.fullName.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="alex@company.com"
                      {...register('email')}
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="organization">Company / Current Role</Label>
                    <Input
                      id="organization"
                      placeholder="Optional"
                      {...register('organization')}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="inquiryType">Inquiry Topic *</Label>
                    <select
                      id="inquiryType"
                      {...register('inquiryType')}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="Candidate Inquiry">Candidate Inquiry</option>
                      <option value="Employer / Recruiter Demo">
                        Employer / Recruiter Demo
                      </option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us which role or recruitment workflow you are inquiring about..."
                    {...register('message')}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive">{errors.message.message}</p>
                  )}
                </div>

                {errorMsg && (
                  <div className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-xs font-medium text-destructive">
                    {errorMsg}
                  </div>
                )}

                {receipt && (
                  <div className="flex items-start gap-2.5 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <div>
                      <p className="font-semibold">Inquiry received successfully!</p>
                      <p className="mt-0.5 text-emerald-800">
                        Reference ID: <span className="font-mono">{receipt.referenceId}</span>
                      </p>
                    </div>
                  </div>
                )}

                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
                  <Send className="h-4 w-4" />
                  {isSubmitting ? 'Sending Message...' : 'Send Message'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
