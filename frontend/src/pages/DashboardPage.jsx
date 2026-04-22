import { useEffect, useMemo, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import AppointmentCards from '../components/dashboard/AppointmentCards';
import AppointmentTable from '../components/dashboard/AppointmentTable';
import StatCard from '../components/dashboard/StatCard';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import FormField from '../components/ui/FormField';
import SectionHeading from '../components/ui/SectionHeading';

const emptyAppointment = {
  appointmentDate: '',
  appointmentTime: '',
  description: '',
  userId: ''
};

const DashboardPage = () => {
  const { user } = useAuth();
  const isAdmin = useMemo(() => user?.role === 'admin', [user]);
  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ ...emptyAppointment });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadAppointments = async () => {
    try {
      const endpoint = isAdmin ? '/appointments' : '/appointments/my';
      const { data } = await axiosClient.get(endpoint);
      setAppointments(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar las citas.');
    }
  };

  const loadUsers = async () => {
    if (!isAdmin) return;

    try {
      const { data } = await axiosClient.get('/users');
      setUsers(data.filter((item) => item.role === 'user'));
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar los usuarios.');
    }
  };

  useEffect(() => {
    loadAppointments();
    loadUsers();
  }, []);

  const stats = useMemo(() => {
    const total = appointments.length;
    const cancelled = appointments.filter((item) => item.status === 'CANCELLED').length;
    const scheduled = appointments.filter((item) => item.status === 'SCHEDULED').length;

    return { total, cancelled, scheduled };
  }, [appointments]);

  const resetForm = () => {
    setForm({ ...emptyAppointment });
    setEditingId(null);
    setError('');
    setMessage('');
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      if (editingId) {
        const endpoint = isAdmin ? `/appointments/${editingId}` : `/appointments/my/${editingId}`;
        const payload = isAdmin
          ? { ...form, userId: Number(form.userId) }
          : {
              appointmentDate: form.appointmentDate,
              appointmentTime: form.appointmentTime,
              description: form.description
            };

        await axiosClient.put(endpoint, payload);
        setMessage('Cita actualizada correctamente.');
      } else {
        const payload = isAdmin
          ? { ...form, userId: Number(form.userId) }
          : {
              appointmentDate: form.appointmentDate,
              appointmentTime: form.appointmentTime,
              description: form.description
            };

        const endpoint = isAdmin ? '/appointments' : '/appointments/my';
        await axiosClient.post(endpoint, payload);
        setMessage('Cita creada correctamente.');
      }

      resetForm();
      loadAppointments();
    } catch (err) {
      setError(err.response?.data?.message || 'La operación falló.');
    }
  };

  const handleEdit = (appointment) => {
    setEditingId(appointment.id);
    setMessage('');
    setError('');
    setForm({
      userId: String(appointment.userId || appointment.user?.id || ''),
      appointmentDate: appointment.appointmentDate,
      appointmentTime: appointment.appointmentTime?.slice(0, 5) || '',
      description: appointment.description
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = async (id) => {
    try {
      setError('');
      setMessage('');
      await axiosClient.patch(`/appointments/my/${id}/cancel`);
      setMessage('Cita cancelada correctamente.');
      loadAppointments();
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo cancelar la cita.');
    }
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      setMessage('');
      const endpoint = isAdmin ? `/appointments/${id}` : `/appointments/my/${id}`;
      await axiosClient.delete(endpoint);
      setMessage('Cita eliminada correctamente.');
      loadAppointments();
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo eliminar la cita.');
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)] xl:grid-cols-[420px_minmax(0,1fr)]">
        <section className="glass-card h-fit p-6 sm:p-8">
          <SectionHeading
            eyebrow={isAdmin ? 'Panel de administrador' : 'Mi agenda'}
            title={editingId ? 'Editar cita' : 'Crear cita'}
            description={
              isAdmin
                ? 'Crea o actualiza citas para cualquier usuario registrado.'
                : 'Agenda una nueva cita y administra tu horario.'
            }
          />

          <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <StatCard label="Total" value={stats.total} helper="Citas cargadas" accent="brand" />
            <StatCard label="Programadas" value={stats.scheduled} helper="Próximas o activas" accent="emerald" />
            <StatCard label="Canceladas" value={stats.cancelled} helper="Registros cancelados" accent="rose" />
          </div>

          <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
            {isAdmin && (
              <FormField label="Usuario" id="userId" hint="Selecciona el usuario al que pertenecerá esta cita.">
                <select
                  id="userId"
                  className="form-control"
                  name="userId"
                  value={form.userId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Seleccionar usuario</option>
                  {users.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.fullName} - {item.username}
                    </option>
                  ))}
                </select>
              </FormField>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Fecha de la cita" id="appointmentDate">
                <input
                  id="appointmentDate"
                  className="form-control"
                  type="date"
                  name="appointmentDate"
                  value={form.appointmentDate}
                  onChange={handleChange}
                  required
                />
              </FormField>

              <FormField label="Hora de la cita" id="appointmentTime">
                <input
                  id="appointmentTime"
                  className="form-control"
                  type="time"
                  name="appointmentTime"
                  value={form.appointmentTime}
                  onChange={handleChange}
                  required
                />
              </FormField>
            </div>

            <FormField label="Descripción" id="description" hint="Agrega detalles breves para identificar la cita.">
              <input
                id="description"
                className="form-control"
                name="description"
                placeholder="Consulta dental, reunión de equipo, asesoría..."
                value={form.description}
                onChange={handleChange}
                required
              />
            </FormField>

            <Alert tone="success">{message}</Alert>
            <Alert tone="error">{error}</Alert>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit" className="flex-1" size="lg">
                {editingId ? 'Actualizar cita' : 'Crear cita'}
              </Button>
              {editingId && (
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  className="flex-1 sm:flex-none"
                  onClick={resetForm}
                >
                  Cancelar edición
                </Button>
              )}
            </div>
          </form>
        </section>

        <section className="glass-card p-6 sm:p-8">
          <SectionHeading
            eyebrow={isAdmin ? 'Resumen general' : 'Mis citas'}
            title={isAdmin ? 'Todas las citas' : 'Mis citas'}
            description={
              isAdmin
                ? 'Revisa y administra todas las citas registradas por los usuarios en el sistema.'
                : 'Revisa tus citas agendadas, edítalas, cancélalas o elimínalas.'
            }
            action={
              <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-600">
                Sesión iniciada como <span className="font-semibold text-slate-900">{user?.username}</span>
              </div>
            }
          />

          <div className="mt-8 space-y-5">
            <AppointmentCards
              appointments={appointments}
              isAdmin={isAdmin}
              onEdit={handleEdit}
              onCancel={handleCancel}
              onDelete={handleDelete}
            />
            <AppointmentTable
              appointments={appointments}
              isAdmin={isAdmin}
              onEdit={handleEdit}
              onCancel={handleCancel}
              onDelete={handleDelete}
            />
          </div>
        </section>
      </div>
    </main>
  );
};

export default DashboardPage;