import { useState } from 'react'
import TodoItem from './TodoItem'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'task 1', done: false },
    { id: 2, text: 'task 2', done: true },
    { id: 3, text: 'task 3', done: false },
  ])
  const [input, setInput] = useState('')

  function addTodo(e) {
    e.preventDefault()
    if (input.trim() === '') return
    setTodos([...todos, { id: Date.now(), text: input.trim(), done: false }])
    setInput('')
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id))
  }

  function editTodo(id, text) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, text } : t)))
  }

  return (
    <div className="min-h-screen bg-blue-50 flex items-start sm:items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl p-5 sm:p-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-6xl">📋</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-950 border-b-4 border-yellow-400 pb-1">
              To Do List
            </h1>
          </div>
          <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-xl text-xl font-semibold text-blue-950">
            <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm">✓</span>
            {todos.length} Tasks
          </div>
        </div>

        <form onSubmit={addTodo} className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 px-5 py-3 text-lg border border-gray-300 rounded-xl outline-none focus:border-blue-500"
          />
          <button className="px-6 py-3 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700">
            + Add Task
          </button>
        </form>

        <ul className="space-y-3">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
          ))}
        </ul>

        {todos.length === 0 && <p className="text-center text-gray-400 mt-4">No tasks yet</p>}
      </div>
    </div>
  )
}

export default App
