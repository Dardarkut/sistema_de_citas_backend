import Button from '../ui/Button';

const statusStyles = {
  SCHEDULED: 'bg-brand-50 text-brand-700 border-brand-100',
  CANCELLED: 'bg-rose-50 text-rose-700 border-rose-100',
  COMPLETED: 'bg-emerald-50 text-emerald-700 border-emerald-100'
};

const AppointmentCards = ({ appointments, isAdmin, onEdit, onCancel, onDelete }) => {
  if (appointments.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
        No appointments found yet.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:hidden">
      {appointments.map((appointment) => (
        <article key={appointment.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">{appointment.description}</p>
              {isAdmin && (
                <p className="mt-1 text-xs text-slate-500">
                  {appointment.user?.fullName || 'N/A'} · {appointment.user?.username || 'No username'}
                </p>
              )}
            </div>
            <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[appointment.status] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
              {appointment.status}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
            <div className="rounded-2xl bg-slate-50 p-3">
              <p className="text-xs uppercase tracking-wide text-slate-400">Date</p>
              <p className="mt-1 font-medium text-slate-900">{appointment.appointmentDate}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3">
              <p className="text-xs uppercase tracking-wide text-slate-400">Time</p>
              <p className="mt-1 font-medium text-slate-900">{String(appointment.appointmentTime).slice(0, 5)}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => onEdit(appointment)}>Edit</Button>
            {!isAdmin && appointment.status !== 'CANCELLED' && (
              <Button size="sm" variant="secondary" onClick={() => onCancel(appointment.id)}>
                Cancel
              </Button>
            )}
            <Button size="sm" variant="danger" onClick={() => onDelete(appointment.id)}>
              Delete
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
};

export default AppointmentCards;
