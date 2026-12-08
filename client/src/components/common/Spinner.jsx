export default function Spinner({ className = 'h-6 w-6' }) {
  return <div className={`${className} animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600`} />;
}
