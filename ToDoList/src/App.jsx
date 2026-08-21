import { useState } from 'react'
import UserTodos from './components/UserTodos.jsx'
function App() {
    const [tasks, setTasks] = useState([])
    const [input, setInput] = useState('')
    const addTask = () => {
        if (input.trim()) {
            setTasks([...tasks, { id: Date.now(), text: input, done: false }])
            setInput('')
        }
    }
    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? {
            ...t, done: !t.done} : t))
    }
    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id))
    }

    return(
        <UserTodos />
      
    );
}

export default App