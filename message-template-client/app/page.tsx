import { getTemplates } from "@/app/actions";
import { TemplateList } from "@/components/template-list";

const Home = async () => {
  const templates = await getTemplates();

  return (
    <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-5 pb-16 pt-11 sm:px-8 sm:pt-14 lg:px-12">
      <header className="mb-9 flex flex-col justify-between gap-5 sm:mb-11 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-[42px] font-semibold leading-[1.08] tracking-[-2px] sm:text-[64px] sm:tracking-[-3px]">
            Well said.
            <br />
            <span className="font-medium text-primary">Beautifully sent.</span>
          </h1>
          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">Email templates, ready when you are.</p>
        </div>
        <span className="w-fit rounded-full border bg-card px-4 py-2 text-xs text-muted-foreground">{templates.length} templates</span>
      </header>
      <TemplateList templates={templates} />
    </main>
  );
};

export default Home;
