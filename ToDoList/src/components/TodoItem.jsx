function TodoItem({ todo, onToggle, onEdit, onDelete }) {
    return (
        <li className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div className="flex items-center gap-2 flex-1">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo)}
                    className="w-4 h-4"
                />
                <span className={todo.completed ? 'line-through text-gray-400' : ''}>
                    {todo.todo}
                </span>
            </div>
            <div className="flex gap-2">
                <button
                    onClick={() => onEdit(todo)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                    Edit
                </button>
                <button
                    onClick={() => onDelete(todo.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                    Delete
                </button>
            </div>
        </li>
    )
}

export default TodoItem
