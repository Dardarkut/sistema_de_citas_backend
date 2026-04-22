import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/layout/AuthLayout';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import FormField from '../components/ui/FormField';

const asideItems = [
  {
    title: 'Acceso rápido',
    description: 'Los usuarios pueden iniciar sesión rápidamente y gestionar sus citas desde cualquier dispositivo.'
  },
  {
    title: 'Listo para administrador',
    description: 'Incluye un usuario administrador por defecto para gestionar todas las citas.'
  },
  {
    title: 'Interfaz responsive',
    description: 'Diseño optimizado para escritorio, tablet y móvil.'
  }
];

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const { data } = await axiosClient.post('/auth/login', form);
      login(data.user, data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al iniciar sesión.');
    }
  };

  return (
    <AuthLayout
      badge="Bienvenido de nuevo"
      title="Inicia sesión para gestionar tus citas"
      subtitle="Accede a tu panel de citas, crea nuevas reservas y mantén todo organizado en un solo lugar."
      asideTitle="Una experiencia moderna de gestión de citas con diseño responsive."
      asideItems={asideItems}
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <FormField label="Usuario" id="username">
          <input
            id="username"
            className="form-control"
            name="username"
            placeholder="Ingresa tu usuario"
            value={form.username}
            onChange={handleChange}
            required
          />
        </FormField>

        <FormField label="Contraseña" id="password">
          <input
            id="password"
            className="form-control"
            name="password"
            type="password"
            placeholder="Ingresa tu contraseña"
            value={form.password}
            onChange={handleChange}
            required
          />
        </FormField>

        <Alert tone="error">{error}</Alert>

        <Button type="submit" className="w-full" size="lg">
          Iniciar sesión
        </Button>

        <p className="text-center text-sm text-slate-500">
          ¿No tienes cuenta?{' '}
          <Link className="font-semibold text-brand-700 hover:text-brand-800" to="/register">
            Regístrate aquí
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;