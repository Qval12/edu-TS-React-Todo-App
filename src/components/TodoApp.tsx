import './TodoApp.css'
import { useState, useEffect } from 'react';
import { type TodoItem, type FilterType } from '../types';
import { TodoForm } from '../TodoForm';
import { TodoRow } from '../TodoRow';

const TodoApp = () => {
    const [todos, setTodos] = useState<TodoItem[]>(() => {
        const saved = localStorage.getItem('my_todos');
        return saved ? JSON.parse(saved) : [];
    });

    const [filter, setFilter] = useState<FilterType>('all');

    useEffect(() => {
        localStorage.setItem('my_todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = (text: string) => {
        const newItem: TodoItem = {
            id: crypto.randomUUID(),
            text,
            completed: false,
        };
        setTodos([...todos, newItem])
    };

    const removeTodo = (id: string) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const toggleComplete = (id: string) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const filteredTodos = todos.filter((todo) => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    })

    return (
        <div className="todo-container">
            <h1 className="todo-title">Todo App</h1>

            <TodoForm onAdd={addTodo} />

            <div className="filter-group">
            <button
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
            >
                Все ({todos.length})
            </button>
            <button
                className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                onClick={() => setFilter('active')}
            >
                Активные
            </button>
            <button
                className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
            >
                Выполненные
            </button>
            </div>

            <ul className="todo-list">
            {filteredTodos.map((todo) => (
                <TodoRow
                key={todo.id}
                todo={todo}
                onToggle={toggleComplete}
                onRemove={removeTodo}
                />
            ))}
    </ul>
  </div>
);
};

export default TodoApp;