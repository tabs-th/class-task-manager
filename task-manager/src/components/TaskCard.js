'use client';

export default function TaskCard({ id, title, done, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white border rounded-lg group hover:border-blue-300 transition">
      <div className="flex items-center gap-3">
        <input 
          type="checkbox" 
          checked={done} 
          onChange={() => onToggle(id)}
          className="h-4 w-4 rounded border-gray-300 text-blue-600"
        />
        <span className={`${done ? 'line-through text-gray-400' : 'text-gray-900'} text-sm`}>
          {title}
        </span>
      </div>
      <button 
        onClick={() => onDelete(id)}
        className="text-gray-300 hover:text-red-500 transition px-2"
      >
        &times;
      </button>
    </div>
  );
}