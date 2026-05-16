export default function BalanceCard({ totals }) {
  return (
    <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-2xl mb-8 border border-white/20">
      <p className="text-indigo-100 text-xs font-medium uppercase tracking-wide mb-1">总余额</p>
      <h2 className="text-4xl font-bold tracking-tighter">¥{totals.balance.toLocaleString()}</h2>
      <div className="flex gap-6 mt-8">
        <div>
          <p className="text-indigo-200 text-[10px] uppercase tracking-wide">总收入</p>
          <p className="text-lg font-bold">¥{totals.income.toLocaleString()}</p>
        </div>
        <div className="w-[1px] bg-indigo-500/50" />
        <div>
          <p className="text-indigo-200 text-[10px] uppercase tracking-wide">总支出</p>
          <p className="text-lg font-bold">¥{totals.expense.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
