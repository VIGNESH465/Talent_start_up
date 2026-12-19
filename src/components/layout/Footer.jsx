import { Briefcase, MapPin, Phone, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Briefcase className="h-4 w-4" />
              </div>
              <span className="font-heading text-base font-bold text-foreground">TalentBridge</span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              A structured employee recruitment front-end platform built for clarity,
              fair evaluation, and transparent candidate-to-recruiter communication.
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              <span>Validated forms · Modular UI · Analytics ready</span>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Details</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>abc</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>1234</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} TalentBridge Recruitment Platform. Frontend UI.</p>
          <p>React · Vite · Tailwind CSS · shadcn/ui · Recharts</p>
        </div>
      </div>
    </footer>
  );
}
