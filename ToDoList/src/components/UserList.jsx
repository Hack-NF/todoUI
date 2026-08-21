function UserList({ users, loading, selectedUser, onSelect }) {
    if (loading) {
        return <p className="text-gray-500">Loading users...</p>
    }
    return (
        <div className="flex flex-wrap gap-2 mb-4">
            {users.map(user => (
                <button
                    key={user.id}
                    onClick={() => onSelect(user.id)}
                    className={'px-3 py-1 rounded text-sm ' +
                        (selectedUser === user.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-800 hover:bg-gray-300')}
                >
                    {user.firstName}
                </button>
            ))}
        </div>
    )
}

export default UserList
