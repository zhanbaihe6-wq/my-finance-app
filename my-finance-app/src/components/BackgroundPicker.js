import { useRef } from 'react';
import { Image as ImageIcon, Trash2 } from 'lucide-react';

export default function BackgroundPicker({ backgroundImage, onChange, onRemove }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => onChange(reader.result);
    reader.onerror = () => onChange(null);
    reader.readAsDataURL(file);
  };

  const cardStyle = backgroundImage
    ? "bg-white/70 backdrop-blur-md border border-white/40 shadow-lg"
    : "bg-white border border-slate-100 shadow-sm";

  return (
    <div className={`p-1.5 rounded-2xl flex gap-1 ${cardStyle}`}>
      <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
      <button onClick={() => fileInputRef.current.click()} className="text-indigo-600 p-2 hover:text-indigo-700 transition-colors" aria-label="更换背景图片">
        <ImageIcon size={20} />
      </button>
      {backgroundImage && (
        <button onClick={onRemove} className="text-slate-400 hover:text-red-500 p-2 transition-colors" aria-label="移除背景图片">
          <Trash2 size={20} />
        </button>
      )}
    </div>
  );
}
