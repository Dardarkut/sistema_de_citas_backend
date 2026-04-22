const StatCard = ({ label, value, helper, accent = 'brand' }) => {
  const accents = {
    brand: 'from-brand-500/15 to-brand-100/70 text-brand-700',
    emerald: 'from-emerald-500/15 to-emerald-100/70 text-emerald-700',
    rose: 'from-rose-500/15 to-rose-100/70 text-rose-700',
    slate: 'from-slate-500/15 to-slate-100/70 text-slate-700'
  };

  return (
    <div className={`rounded-3xl border border-white/70 bg-gradient-to-br ${accents[accent]} p-5 shadow-soft`}>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-4 text-3xl font-bold text-slate-950">{value}</p>
      {helper && <p className="mt-2 text-sm text-slate-500">{helper}</p>}
    </div>
  );
};

export default StatCard;
