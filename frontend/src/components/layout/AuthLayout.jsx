const AuthLayout = ({ title, subtitle, badge, children, asideTitle, asideItems }) => {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-7xl items-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 shadow-soft backdrop-blur lg:grid-cols-[1.1fr_0.9fr]">
        <section className="order-2 px-6 py-10 sm:px-10 lg:order-1 lg:px-14 lg:py-14">
          <div className="mb-8 max-w-md">
            {badge && <span className="inline-flex rounded-full bg-brand-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-brand-700">{badge}</span>}
            <h1 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">{title}</h1>
            <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">{subtitle}</p>
          </div>
          <div className="max-w-md">{children}</div>
        </section>

        <aside className="order-1 flex min-h-[260px] flex-col justify-between bg-slate-950 px-6 py-8 text-white sm:px-10 lg:order-2 lg:min-h-full lg:px-12 lg:py-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Gestion de citas fácil y rápida
            </div>
            <h2 className="mt-6 max-w-sm text-3xl font-semibold leading-tight text-white">{asideTitle}</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {asideItems?.map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
};

export default AuthLayout;
