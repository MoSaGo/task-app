import api from "./axios";
import type { Task, TaskCreateDTO, TaskUpdateDTO } from "@/types/task";

export const getTasks = async (): Promise<Task[]> =>{
    const response = await api.get("/tasks/");
    return response.data
};

export const getTask = async (id: number | string): Promise<Task> => {
    const response = await api.get<Task>(`/tasks/${id}/`);
    return response.data;
};

export const createTask = async (data: TaskCreateDTO): Promise<Task> => {
  const response = await api.post<Task>("/tasks/", data);
  return response.data;
};

export const updateTask = async (id: number, data: TaskUpdateDTO): Promise<Task> => {
    const response = await api.patch<Task>(`/tasks/${id}/`, data);
    return response.data;
};

export const deleteTask = async (id: number) => {
    await api.delete(`/tasks/${id}/`);
};