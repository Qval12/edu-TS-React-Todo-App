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
        
        <div>
            <h1>Todo App</h1>
            <TodoForm onAdd={addTodo} />

            <div style={{ margin: '12px 0'}}>
                <button
                onClick={() => setFilter('all')}
                style={{ fontWeight: filter === 'all' ? 'bold' : 'normal'}}>
                    Все
                </button>
                <button
                onClick={() => setFilter('active')}
                style={{ fontWeight: filter === 'active' ? 'bold' : 'normal'}}>
                    Активные
                </button>
                <button
                onClick={() => setFilter('completed')}
                style={{ fontWeight: filter === 'completed' ? 'bold' : 'normal'}}>
                    Выполненные
                </button>
                
                <ul>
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
        </div>
    );
};

export default TodoApp;