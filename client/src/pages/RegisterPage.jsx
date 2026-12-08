import { Navigate } from 'react-router-dom';
import AuthForm from '../components/auth/AuthForm';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { user } = useAuth();
  return user ? <Navigate to="/" replace /> : <AuthForm mode="register" />;
}
