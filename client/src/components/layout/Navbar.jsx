import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="flex items-center justify-between border-b bg-white px-4 py-3">
      <h1 className="text-lg font-bold">📄 Smart PDF Assistant</h1>
      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-slate-500 sm:inline">{user?.name}</span>
        <Button variant="outline" onClick={logout}>Logout</Button>
      </div>
    </header>
  );
}
