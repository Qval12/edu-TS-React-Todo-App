export interface TodoItem {
    id: string,
    text: string,
    completed: boolean;
}

export type FilterType = 'all' | 'active' | 'completed';