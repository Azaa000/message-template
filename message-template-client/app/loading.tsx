const Loading = () => (
  <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 space-y-10 px-5 py-14 sm:px-8 lg:px-12" aria-busy="true">
    <span role="status" className="sr-only">Loading templates…</span>
    <div className="h-24 w-2/3 max-w-lg rounded-2xl bg-muted motion-safe:animate-pulse" />
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((item) => <div key={item} className="h-80 rounded-[20px] border bg-card motion-safe:animate-pulse" />)}
    </div>
  </main>
);

export default Loading;
