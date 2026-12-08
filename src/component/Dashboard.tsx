import { useState, type FormEvent } from 'react'

interface Task {
  id: number
  title: string
  description: string
  priority: string
  completed: boolean
}

interface DashboardProps {
  onLogout: () => void
}

function Dashboard({ onLogout }: DashboardProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [editingId, setEditingId] = useState<number | null>(null)

  // Add or update a task
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!title.trim()) return

    if (editingId !== null) {
      setTasks(
        tasks.map((task) =>
          task.id === editingId
            ? { ...task, title, description, priority }
            : task
        )
      )
    } else {
      const newTask: Task = {
        id: Date.now(),
        title,
        description,
        priority,
        completed: false,
      }

      setTasks([...tasks, newTask])
    }

    handleCancel()
  }

  // Edit a task
  function handleEdit(task: Task) {
    setTitle(task.title)
    setDescription(task.description)
    setPriority(task.priority)
    setEditingId(task.id)
  }

  // Clear the form
  function handleCancel() {
    setTitle('')
    setDescription('')
    setPriority('Medium')
    setEditingId(null)
  }

  // Delete a task
  function handleDelete(id: number) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // Mark a task as completed
  function handleComplete(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  return (
    <div className="min-h-screen bg-[#e9fff0] bg-[linear-gradient(rgba(0,180,80,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(0,180,80,0.08)_1px,transparent_1px)] bg-[size:30px_30px] p-6">

      <div className="mx-auto max-w-5xl">

        <h1 className="mb-8 text-4xl font-bold text-[#073b20]">
          Dashboard Page
        </h1>

        <div className="rounded-xl bg-white p-8 shadow-lg">

          {/* Dashboard Header */}
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              Your Tasks
            </h2>

            <button
              onClick={onLogout}
              className="rounded-lg bg-gray-900 px-5 py-2 font-semibold text-white hover:bg-gray-700"
            >
              Logout
            </button>
          </div>

          {/* Task Form */}
          <form onSubmit={handleSubmit} className="mb-8">

            <label className="mb-2 block font-semibold text-gray-800">
              Task Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              required
              className="mb-4 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-500"
            />

            <label className="mb-2 block font-semibold text-gray-800">
              Description (Optional)
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
              rows={3}
              className="mb-4 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-500"
            />

            <label className="mb-2 block font-semibold text-gray-800">
              Priority
            </label>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="mb-5 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-500"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <button
              type="submit"
              className="rounded-lg bg-green-500 px-6 py-3 font-bold text-white hover:bg-green-600"
            >
              {editingId !== null ? 'Save' : 'Add Task'}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={handleCancel}
                className="ml-3 rounded-lg bg-gray-800 px-6 py-3 font-bold text-white hover:bg-gray-700"
              >
                Cancel
              </button>
            )}

          </form>

          {/* Task List */}
          <div>

            <h2 className="mb-4 text-xl font-bold text-gray-900">
              Task List
            </h2>

            {tasks.length === 0 && (
              <p className="text-gray-500">
                No tasks yet. Add your first task!
              </p>
            )}

            {tasks.map((task) => (
              <div
                key={task.id}
                className="mb-4 rounded-lg border border-gray-200 p-5"
              >

                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div className="flex items-center gap-3">

                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleComplete(task.id)}
                      className="h-5 w-5 accent-green-500"
                    />

                    <div>

                      <h3
                        className={`font-bold ${
                          task.completed
                            ? 'text-gray-400 line-through'
                            : 'text-gray-900'
                        }`}
                      >
                        {task.title}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {task.description}
                      </p>

                      <span className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-sm text-green-800">
                        {task.priority}
                      </span>

                    </div>
                  </div>

                  <div className="flex gap-2">

                    <button
                      type="button"
                      onClick={() => handleEdit(task)}
                      className="rounded-lg bg-green-500 px-4 py-2 text-white hover:bg-green-600"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(task.id)}
                      className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                    >
                      Delete
                    </button>

                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard