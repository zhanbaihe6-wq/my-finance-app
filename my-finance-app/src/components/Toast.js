import { useEffect } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

export default function Toast({ message, type, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const bg = type === 'success' ? 'bg-emerald-600' : 'bg-red-500';
  const Icon = type === 'success' ? CheckCircle : XCircle;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-slide-down">
      <div className={`${bg} text-white px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2.5`}>
        <Icon size={18} />
        <span className="font-medium text-sm">{message}</span>
        <button onClick={onClose} className="ml-1 opacity-70 hover:opacity-100" aria-label="关闭通知">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
