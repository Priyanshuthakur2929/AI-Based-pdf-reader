import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { errorMessage } from '../../api/axios';
import Button from '../common/Button';

const inputCls = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none';

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await (isRegister ? register(form) : login(form));
      navigate('/', { replace: true });
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold">📄 Smart PDF Assistant</h1>
        <p className="text-sm text-slate-500">{isRegister ? 'Create your account' : 'Sign in to continue'}</p>

        {isRegister && <input className={inputCls} name="name" placeholder="Name" value={form.name} onChange={onChange} required />}
        <input className={inputCls} type="email" name="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input className={inputCls} type="password" name="password" placeholder="Password (min 6 chars)" minLength={6} value={form.password} onChange={onChange} required />

        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? 'Please wait…' : isRegister ? 'Register' : 'Login'}
        </Button>

        <p className="text-center text-sm text-slate-500">
          {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          <Link className="text-indigo-600 hover:underline" to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Login' : 'Register'}
          </Link>
        </p>
      </form>
    </div>
  );
}
