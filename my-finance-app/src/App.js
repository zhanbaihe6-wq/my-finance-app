import { useState, useMemo } from 'react';
import BalanceCard from './components/BalanceCard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import BackgroundPicker from './components/BackgroundPicker';
import Toast from './components/Toast';

const STORAGE_KEY = 'transactions';

function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTransactions(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export default function App() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [submitting, setSubmitting] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState(() => localStorage.getItem('bg_image'));
  const [toast, setToast] = useState(null);

  function handleAddTransaction(record) {
    setSubmitting(true);
    const newRecord = {
      ...record,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    };
    const updated = [newRecord, ...transactions];
    setTransactions(updated);
    saveTransactions(updated);
    setToast({ message: '已保存', type: 'success' });
    setSubmitting(false);
  }

  function handleDelete(id) {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    saveTransactions(updated);
    setToast({ message: '已删除', type: 'success' });
  }

  function handleBgChange(dataUrl) {
    if (!dataUrl) return;
    setBackgroundImage(dataUrl);
    localStorage.setItem('bg_image', dataUrl);
  }

  function handleBgRemove() {
    setBackgroundImage(null);
    localStorage.removeItem('bg_image');
  }

  const totals = useMemo(() => {
    return transactions.reduce((acc, t) => {
      const val = parseFloat(t.amount) || 0;
      if (t.type === 'income') { acc.income += val; acc.balance += val; }
      else { acc.expense += val; acc.balance -= val; }
      return acc;
    }, { balance: 0, income: 0, expense: 0 });
  }, [transactions]);

  const cardStyle = backgroundImage
    ? "bg-white/70 backdrop-blur-md border border-white/40 shadow-lg"
    : "bg-white border border-slate-100 shadow-sm";

  const textClass = backgroundImage ? 'text-white drop-shadow-md' : 'text-slate-800';

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20 transition-all duration-500 relative"
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' } : {}}>
      {backgroundImage && <div className="absolute inset-0 bg-black/10 z-0" />}

      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />

      <div className="max-w-md mx-auto px-4 pt-8 relative z-10">
        <header className="mb-6 flex justify-between items-center">
          <h1 className={`text-2xl font-black ${textClass}`}>记账本</h1>
          <BackgroundPicker backgroundImage={backgroundImage} onChange={handleBgChange} onRemove={handleBgRemove} />
        </header>

        <BalanceCard totals={totals} />

        <div className={`rounded-3xl p-6 mb-8 ${cardStyle}`}>
          <TransactionForm onSubmit={handleAddTransaction} loading={submitting} />
        </div>

        <TransactionList transactions={transactions} onDelete={handleDelete} />
      </div>
    </div>
  );
}
