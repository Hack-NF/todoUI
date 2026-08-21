function TodoForm({ input, onInputChange, editingId, onSubmit, onCancel }) {
    return (
        <form onSubmit={onSubmit} className="flex flex-col gap-2 mb-4">
            <input
                value={input}
                onChange={(e) => onInputChange(e.target.value)}
                placeholder={editingId === null ? 'Write a new task...' : 'Edit task...'}
                className="border p-2 rounded"
            />
            <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
                {editingId === null ? 'Add Task' : 'Update Task'}
            </button>
            {editingId !== null && (
                <button
                    type="button"
                    onClick={onCancel}
                    className="bg-gray-400 text-white p-2 rounded hover:bg-gray-500"
                >
                    Cancel
                </button>
            )}
        </form>
    )
}

export default TodoForm
