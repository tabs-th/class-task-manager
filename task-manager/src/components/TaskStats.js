'use client';

export default function TaskStats({ total, completed, active, onClearCompleted }) {
  if (total === 0) return null;

  return (
    <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg mb-6 border border-blue-100">
      <div className="flex gap-4 text-sm text-blue-800">
        <span><strong>{total}</strong> Total</span>
        <span><strong>{active}</strong> Active</span>
        <span><strong>{completed}</strong> Done</span>
      </div>
      {completed > 0 && (
        <button 
          onClick={onClearCompleted}
          className="text-xs text-blue-600 hover:text-blue-800 font-semibold"
        >
          Clear Done
        </button>
      )}
    </div>
  );
}