import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MessageTemplate } from "@/app/actions";

export const TemplateList = ({ templates }: { templates: MessageTemplate[] }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {templates.map((template) => (
      <Link
        href={`/templates/${template.id}`}
        prefetch
        key={template.id}
        className="group min-w-0 overflow-hidden rounded-[22px] border bg-card p-2.5 shadow-sm shadow-foreground/[0.025] transition-[box-shadow,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transform-none motion-reduce:transition-none"
      >
        <div className="flex h-64 justify-center overflow-hidden rounded-[14px] bg-muted px-4 pt-7 transition-colors group-hover:bg-secondary sm:h-70">
          <div
            aria-hidden="true"
            className="w-[600px] shrink-0 origin-top scale-[0.44] overflow-hidden rounded-xl bg-white shadow-[0_5px_24px_#2a272318] transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transition-none"
          >
            <iframe
              title={`${template.name} preview`}
              srcDoc={template.html}
              sandbox=""
              referrerPolicy="no-referrer"
              tabIndex={-1}
              loading="lazy"
              className="pointer-events-none h-[700px] w-[600px] border-0"
            />
          </div>
        </div>
        <div className="px-3 pb-2 pt-5">
          <h2 className="text-[15px] font-semibold leading-6 tracking-[-0.35px]">{template.name}</h2>
          <p className="mt-1.5 line-clamp-1 text-[13px] leading-6 text-muted-foreground">{template.subject}</p>
          <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3.5 text-xs font-medium">
            <span className="transition-colors group-hover:text-primary">Preview template</span>
            <span className="grid size-8 place-items-center rounded-full bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    ))}
    {!templates.length && <p className="py-10 text-sm text-muted-foreground">No templates available.</p>}
  </div>
);
