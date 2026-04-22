import Button from '../ui/Button';

const badgeClass = (status) => {
  if (status === 'CANCELLED') return 'bg-rose-50 text-rose-700 border-rose-100';
  if (status === 'COMPLETED') return 'bg-emerald-50 text-emerald-700 border-emerald-100';
  return 'bg-brand-50 text-brand-700 border-brand-100';
};

const AppointmentTable = ({ appointments, isAdmin, onEdit, onCancel, onDelete }) => {
  return (
    <div className="hidden overflow-hidden rounded-3xl border border-slate-200 md:block">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              {isAdmin && <th className="px-6 py-4 font-semibold">Usuario</th>}
              <th className="px-6 py-4 font-semibold">Fecha</th>
              <th className="px-6 py-4 font-semibold">Hora</th>
              <th className="px-6 py-4 font-semibold">Descripción</th>
              <th className="px-6 py-4 font-semibold">Estado</th>
              <th className="px-6 py-4 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} className="px-6 py-10 text-center text-slate-500">
                  No se encontraron citas.
                </td>
              </tr>
            ) : (
              appointments.map((appointment) => (
                <tr key={appointment.id} className="align-top">
                  {isAdmin && (
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">{appointment.user?.fullName || 'N/A'}</p>
                      <p className="text-xs text-slate-500">{appointment.user?.username || ''}</p>
                    </td>
                  )}
                  <td className="px-6 py-4 text-slate-700">{appointment.appointmentDate}</td>
                  <td className="px-6 py-4 text-slate-700">{String(appointment.appointmentTime).slice(0, 5)}</td>
                  <td className="px-6 py-4 font-medium text-slate-900">{appointment.description}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${badgeClass(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" onClick={() => onEdit(appointment)}>
                        Editar
                      </Button>
                      {!isAdmin && appointment.status !== 'CANCELLED' && (
                        <Button size="sm" variant="secondary" onClick={() => onCancel(appointment.id)}>
                          Cancelar
                        </Button>
                      )}
                      <Button size="sm" variant="danger" onClick={() => onDelete(appointment.id)}>
                        Eliminar
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppointmentTable;
