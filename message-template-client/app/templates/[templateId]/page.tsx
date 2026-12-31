import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getTemplate } from "@/app/actions";
import { TemplateDetails } from "@/components/template-details";

const TemplatePage = async ({ params }: PageProps<"/templates/[templateId]">) => {
  const { templateId } = await params;
  const template = await getTemplate(templateId);

  return (
    <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-5 pb-16 pt-8 sm:px-8 lg:px-12">
      <Link href="/" className="mb-7 inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary">
        <ArrowLeft className="size-3.5" /> All templates
      </Link>
      <TemplateDetails template={template} />
    </main>
  );
};

export default TemplatePage;
