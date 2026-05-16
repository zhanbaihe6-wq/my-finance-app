import { useState } from 'react';
import { Trash2, PackageOpen } from 'lucide-react';
import { Utensils, Car, Home, Gift, Briefcase, ShoppingBag, MoreHorizontal } from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';

const CATEGORY_MAP = {
  food: { icon: Utensils, color: 'bg-orange-100 text-orange-600' },
  transport: { icon: Car, color: 'bg-blue-100 text-blue-600' },
  housing: { icon: Home, color: 'bg-purple-100 text-purple-600' },
  shopping: { icon: ShoppingBag, color: 'bg-pink-100 text-pink-600' },
  salary: { icon: Briefcase, color: 'bg-green-100 text-green-600' },
  gift: { icon: Gift, color: 'bg-red-100 text-red-600' },
  other: { icon: MoreHorizontal, color: 'bg-gray-100 text-gray-600' },
};

export default function TransactionList({ transactions, onDelete }) {
  const [deleteId, setDeleteId] = useState(null);
  const transactionToDelete = transactions.find(t => t.id === deleteId);

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-slate-800">流水明细</h3>

      {transactions.length === 0 ? (
        <div className="flex flex-col items-center py-12 text-slate-400">
          <PackageOpen size={48} className="mb-3" />
          <p className="font-medium">暂无交易记录</p>
          <p className="text-xs mt-1">添加你的第一笔收支吧</p>
        </div>
      ) : (
        transactions.map((t) => {
          const cat = CATEGORY_MAP[t.category] || CATEGORY_MAP.other;
          const Icon = cat.icon;
          const isIncome = t.type === 'income';
          return (
            <div key={t.id} className="p-4 rounded-[1.5rem] flex items-center justify-between bg-white border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${cat.color}`}>
                  <Icon size={18} />
                </div>
                <span className="font-bold text-slate-800">{t.text}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className={`font-black ${isIncome ? 'text-green-600' : 'text-slate-800'}`}>
                  {isIncome ? '+' : '-'}¥{parseFloat(t.amount).toLocaleString()}
                </span>
                <button
                  onClick={() => setDeleteId(t.id)}
                  className="text-slate-300 hover:text-red-500 transition-colors"
                  aria-label={`删除 ${t.text}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })
      )}

      <ConfirmDialog
        open={!!deleteId}
        title="确认删除"
        message={transactionToDelete ? `确定要删除「${transactionToDelete.text}」吗？此操作不可撤销。` : ''}
        onConfirm={() => { onDelete(deleteId); setDeleteId(null); }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
