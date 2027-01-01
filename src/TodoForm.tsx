import { useState, type SubmitEvent } from 'react';

interface TodoFormProps {
    onAdd: (text: string) => void;
}

export function TodoForm({ onAdd }: TodoFormProps) {
    const [text, setText] = useState('');

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!text.trim()) return;

        onAdd(text.trim());
        setText('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Новая задача..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit">Добавить</button>
        </form>
    )
}