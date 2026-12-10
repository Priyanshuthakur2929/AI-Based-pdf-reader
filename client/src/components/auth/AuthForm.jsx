import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { errorMessage } from '../../api/axios';
import Button from '../common/Button';

const inputCls = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none';

function LoginIllustration() {
  const [tilt, setTilt] = useState({ x: 8, y: -16 });

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setTilt({ x: 8 - y * 14, y: -16 + x * 22 });
  };

  return (
    <aside className="login-hero" onPointerMove={handlePointerMove} onPointerLeave={() => setTilt({ x: 8, y: -16 })}>
      <div className="login-hero__copy">
        <p className="login-hero__eyebrow">
          <span className="login-hero__eyebrow-dot" />
          Your AI-powered PDF workspace
        </p>
        <h2>Make every page<br />part of the conversation.</h2>
        <p className="login-hero__description">
          Ask questions, uncover insights, and get answers grounded in your documents.
        </p>
      </div>

      <div className="login-art" aria-hidden="true">
        <div
          className="login-art__scene"
          style={{ '--tilt-x': `${tilt.x}deg`, '--tilt-y': `${tilt.y}deg` }}
        >
          <div className="login-art__float">
            <div className="login-paper login-paper--back" />
            <div className="login-paper login-paper--middle" />
            <div className="login-paper login-paper--front">
              <span className="login-paper__badge">PDF</span>
              <span className="login-paper__title" />
              <span className="login-paper__line login-paper__line--wide" />
              <span className="login-paper__line" />
              <span className="login-paper__line login-paper__line--short" />
              <span className="login-paper__highlight" />
              <span className="login-paper__line login-paper__line--wide" />
              <span className="login-paper__line" />
              <span className="login-paper__line login-paper__line--short" />
            </div>
            <div className="login-answer">
              <span className="login-answer__icon">✦</span>
              <span><strong>Answer found</strong><small>3 cited sources</small></span>
            </div>
            <div className="login-orbit login-orbit--one" />
            <div className="login-orbit login-orbit--two" />
          </div>
        </div>
      </div>

      <div className="login-hero__footer">
        <span className="login-hero__footer-icon">✦</span>
        Understand your documents, not just read them.
      </div>
    </aside>
  );
}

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
    <div className={`auth-shell ${isRegister ? 'auth-shell--register' : 'auth-shell--login'}`}>
      {!isRegister && <LoginIllustration />}
      <form
        onSubmit={onSubmit}
        className={`auth-form w-full space-y-4 rounded-2xl bg-white p-8 shadow-lg ${isRegister ? 'max-w-sm' : 'max-w-md'}`}
      >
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
