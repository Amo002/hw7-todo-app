import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(todo.text)

  function save() {
    if (text.trim() === '') return
    onEdit(todo.id, text.trim())
    setEditing(false)
  }

  return (
    <li className={`flex items-center gap-4 p-3 rounded-xl border border-gray-100 shadow-sm ${todo.done ? 'bg-blue-50' : 'bg-white'}`}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="w-6 h-6 accent-blue-600 cursor-pointer"
      />

      {editing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && save()}
          className="flex-1 min-w-0 px-2 py-1 border border-blue-300 rounded-lg outline-none text-lg"
          autoFocus
        />
      ) : (
        <span className={`flex-1 min-w-0 break-words text-lg font-semibold ${todo.done ? 'line-through text-gray-400' : 'text-gray-900'}`}>
          {todo.text}
        </span>
      )}

      {editing ? (
        <button onClick={save} className="px-3 py-1.5 rounded-lg bg-green-100 text-green-700 font-medium hover:bg-green-200">
          Save
        </button>
      ) : (
        <button onClick={() => setEditing(true)} className="px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 font-medium hover:bg-blue-200">
          ✎ Edit
        </button>
      )}

      <button onClick={() => onDelete(todo.id)} className="px-3 py-1.5 rounded-lg bg-pink-100 text-pink-600 font-medium hover:bg-pink-200">
        🗑 Delete
      </button>
    </li>
  )
}

export default TodoItem
