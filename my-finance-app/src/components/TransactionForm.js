import { useState } from 'react';
import { PlusCircle, Utensils, Car, Home, Gift, Briefcase, ShoppingBag, MoreHorizontal } from 'lucide-react';

const CATEGORIES = [
  { id: 'food', name: '餐饮', icon: Utensils, color: 'bg-orange-100 text-orange-600' },
  { id: 'transport', name: '交通', icon: Car, color: 'bg-blue-100 text-blue-600' },
  { id: 'housing', name: '居住', icon: Home, color: 'bg-purple-100 text-purple-600' },
  { id: 'shopping', name: '购物', icon: ShoppingBag, color: 'bg-pink-100 text-pink-600' },
  { id: 'salary', name: '工资', icon: Briefcase, color: 'bg-green-100 text-green-600' },
  { id: 'gift', name: '人情', icon: Gift, color: 'bg-red-100 text-red-600' },
  { id: 'other', name: '其他', icon: MoreHorizontal, color: 'bg-gray-100 text-gray-600' },
];

export default function TransactionForm({ onSubmit, loading }) {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('food');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || !amount || parseFloat(amount) <= 0) return;
    onSubmit({ text: text.trim(), amount: parseFloat(amount), type, category });
    setText('');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex bg-slate-900/5 p-1 rounded-full text-xs font-bold">
        <button type="button" onClick={() => setType('expense')} className={`px-4 py-1.5 rounded-full flex-1 transition-all ${type === 'expense' ? 'bg-white text-red-500 shadow-sm' : 'text-slate-500'}`}>支出</button>
        <button type="button" onClick={() => setType('income')} className={`px-4 py-1.5 rounded-full flex-1 transition-all ${type === 'income' ? 'bg-white text-green-600 shadow-sm' : 'text-slate-500'}`}>收入</button>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-400 mb-2">分类</p>
        <div className="grid grid-cols-4 gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`flex flex-col items-center gap-0.5 p-2 rounded-xl transition-all text-[10px] font-medium
                ${category === cat.id ? `${cat.color} ring-2 ring-indigo-200` : 'text-slate-400 bg-slate-50 hover:bg-slate-100'}`}
            >
              <cat.icon size={18} />
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="项目名称"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={50}
          aria-label="交易描述"
          className="w-full px-4 py-3 bg-white/50 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <input
          type="number"
          placeholder="金额"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          aria-label="金额"
          className="w-full px-4 py-3 bg-white/50 rounded-xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
            保存中...
          </span>
        ) : (
          <><PlusCircle size={20} /> 保存</>
        )}
      </button>
    </form>
  );
}
