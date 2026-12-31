import { ChevronDown } from "lucide-react";
import type { MessageTemplate } from "@/app/actions";
import { SendMessage } from "@/components/send-message";

export const TemplateDetails = ({ template }: { template: MessageTemplate }) => (
  <div>
    <h1 className="mb-8 max-w-3xl text-3xl font-semibold leading-tight tracking-[-1px] sm:text-[40px]">{template.name}</h1>
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <aside className="lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1">
        <SendMessage templateId={template.id} />
      </aside>
      <section
        className="min-w-0 overflow-hidden rounded-[22px] border bg-card shadow-sm shadow-foreground/[0.025] lg:col-start-1 lg:row-start-1"
        aria-label="Email preview"
      >
        <div className="border-b bg-background/60 px-5 py-4 sm:px-6">
          <span className="text-[11px] font-medium text-muted-foreground">Subject</span>
          <p className="mt-1 text-sm leading-6">{template.subject}</p>
        </div>
        <iframe title={template.name} srcDoc={template.html} sandbox="" referrerPolicy="no-referrer" className="h-[620px] w-full border-0 bg-white" />
        <details className="group border-t px-5 py-4 sm:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-medium [&::-webkit-details-marker]:hidden">
            Plain text
            <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-xs leading-6 text-muted-foreground">{template.text}</pre>
        </details>
      </section>
    </div>
  </div>
);
