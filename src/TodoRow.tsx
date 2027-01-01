import { type TodoItem } from './types';

interface TodoRowProps {
    todo: TodoItem;
    onToggle: (id: string) => void;
    onRemove: (id: string) => void;
}

export function TodoRow({ todo, onToggle, onRemove }: TodoRowProps) {
    return (
        <li>
            <input
                type='checkbox'
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}>
            </input>
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none'}}>
                {todo.text}
            </span>
            <button onClick={() => onRemove(todo.id)}>Удалить</button>
        </li>
    )
}