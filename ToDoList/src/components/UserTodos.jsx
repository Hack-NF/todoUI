import { useState, useEffect } from 'react'
import UserList from './UserList.jsx'
import TodoForm from './TodoForm.jsx'
import TodoItem from './TodoItem.jsx'

function UserTodos() {
    const [users, setUsers] = useState([])
    const [selectedUser, setSelectedUser] = useState(null)
    const [todos, setTodos] = useState([])
    const [input, setInput] = useState('')
    const [editingId, setEditingId] = useState(null)
    const [loadingUsers, setLoadingUsers] = useState(true)
    const [loadingTodos, setLoadingTodos] = useState(false)

    useEffect(() => {
        fetch('https://dummyjson.com/users')
            .then(res => res.json())
            .then(data => setUsers(data.users))
            .catch(err => console.error('Users load fail:', err))
            .finally(() => setLoadingUsers(false))
    }, [])

    const selectUser = (userId) => {
        setSelectedUser(userId)
        setEditingId(null)
        setInput('')
        setLoadingTodos(true)
        fetch(`https://dummyjson.com/users/${userId}/todos`)
            .then(res => res.json())
            .then(data => setTodos(data.todos))
            .catch(err => console.error('Todos load fail:', err))
            .finally(() => setLoadingTodos(false))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!input.trim() || selectedUser === null) return

        if (editingId === null) {
            fetch('https://dummyjson.com/todos/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ todo: input.trim(), completed: false, userId: selectedUser })
            })
                .then(res => res.json())
                .then(newTodo => {
                    setTodos([...todos, newTodo])
                    setInput('')
                })
        } else {
            fetch(`https://dummyjson.com/todos/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ todo: input.trim() })
            })
                .then(res => res.json())
                .then(updated => {
                    setTodos(todos.map(t => t.id === editingId ? { ...t, todo: updated.todo } : t))
                    setEditingId(null)
                    setInput('')
                })
        }
    }

    const toggleTodo = (todo) => {
        fetch(`https://dummyjson.com/todos/${todo.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed: !todo.completed })
        })
            .then(res => res.json())
            .then(updated => {
                setTodos(todos.map(t => t.id === updated.id ? { ...t, completed: updated.completed } : t))
            })
            .catch(err => console.error('Toggle fail:', err))
    }

    const startEdit = (todo) => {
        setEditingId(todo.id)
        setInput(todo.todo)
    }

    const cancelEdit = () => {
        setEditingId(null)
        setInput('')
    }

    const deleteTodo = (id) => {
        fetch(`https://dummyjson.com/todos/${id}`, { method: 'DELETE' })
            .then(() => setTodos(todos.filter(t => t.id !== id)))
            .catch(err => console.error('Delete fail:', err))
    }

    return (
        <div className="max-w-md mx-auto mt-6 p-4 bg-white rounded shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Users Todo</h2>

            <UserList users={users} loading={loadingUsers} selectedUser={selectedUser} onSelect={selectUser} />

            {selectedUser === null ? (
                <p className="text-gray-500 text-sm">Click on a user above to see their todos</p>
            ) : loadingTodos ? (
                <p className="text-gray-500">Loading todos...</p>
            ) : (
                <>
                    <TodoForm
                        input={input}
                        onInputChange={setInput}
                        editingId={editingId}
                        onSubmit={handleSubmit}
                        onCancel={cancelEdit}
                    />
                    <ul className="space-y-2">
                        {todos.map(todo => (
                            <TodoItem
                                key={todo.id}
                                todo={todo}
                                onToggle={toggleTodo}
                                onEdit={startEdit}
                                onDelete={deleteTodo}
                            />
                        ))}
                    </ul>
                </>
            )}
        </div>
    )
}

export default UserTodos
