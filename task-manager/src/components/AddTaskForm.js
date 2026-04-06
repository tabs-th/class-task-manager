'use client';
import { useState } from 'react';

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title);
    setTitle(''); // Clears the input after adding
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 border rounded px-3 py-2 text-sm"
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
        Add
      </button>
    </form>
  );
}