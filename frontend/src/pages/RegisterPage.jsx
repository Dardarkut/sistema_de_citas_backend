import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import AuthLayout from '../components/layout/AuthLayout';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import FormField from '../components/ui/FormField';

const asideItems = [
  {
    title: 'Registro sencillo',
    description: 'Crea tu cuenta en segundos con solo tus datos personales.'
  },
  {
    title: 'Acceso protegido',
    description: 'La autenticación con JWT mantiene segura tu cuenta y tus citas.'
  },
  {
    title: 'Listo para crecer',
    description: 'Una base moderna con React + Node.js preparada para futuras mejoras.'
  }
];

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await axiosClient.post('/auth/register', form);
      setSuccess('Usuario registrado correctamente. Redirigiendo al inicio de sesión...');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrarse.');
    }
  };

  return (
    <AuthLayout
      badge="Crear cuenta"
      title="Empieza a agendar en minutos"
      subtitle="Registra una cuenta para crear, actualizar y cancelar citas con una interfaz moderna y responsive."
      asideTitle="Diseñado para usuarios y administradores que necesitan claridad y rapidez."
      asideItems={asideItems}
    >
      <form className="grid gap-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Nombre completo" id="fullName">
            <input
              id="fullName"
              className="form-control"
              name="fullName"
              placeholder="Juan Pérez"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </FormField>

          <FormField label="Usuario" id="username">
            <input
              id="username"
              className="form-control"
              name="username"
              placeholder="juanperez"
              value={form.username}
              onChange={handleChange}
              required
            />
          </FormField>
        </div>

        <FormField label="Correo electrónico" id="email">
          <input
            id="email"
            className="form-control"
            name="email"
            type="email"
            placeholder="juan@email.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </FormField>

        <FormField label="Contraseña" id="password" hint="Usa al menos 6 caracteres para mayor seguridad.">
          <input
            id="password"
            className="form-control"
            name="password"
            type="password"
            placeholder="Crea una contraseña segura"
            value={form.password}
            onChange={handleChange}
            required
          />
        </FormField>

        <Alert tone="error">{error}</Alert>
        <Alert tone="success">{success}</Alert>

        <Button type="submit" className="w-full" size="lg">
          Crear cuenta
        </Button>

        <p className="text-center text-sm text-slate-500">
          ¿Ya tienes una cuenta?{' '}
          <Link className="font-semibold text-brand-700 hover:text-brand-800" to="/login">
            Inicia sesión
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;