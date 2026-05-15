export interface TaskCreateDTO{
    title: string;
    description: string;
    is_completed: boolean;
}

export interface Task{
    id: number;
    title: string;
    description: string;
    is_completed: boolean;
    created_at: string;
}

export interface TaskUpdateDTO{
    title?: string;
    description?: string;
    is_completed?: boolean;
}
