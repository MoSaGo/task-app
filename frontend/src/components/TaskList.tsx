import type { Task } from "@/types/task";
import TaskItem from "./TaskItem";

type Props = {
  tasks: Task[];
  onDelete: (task: Task) => void;
};

export default function TaskList({ tasks, onDelete }: Props) {
  if (tasks.length === 0) {
    return <p>No tasks found</p>;
  }

  return (
    <>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
        />
      ))}
    </>
  );
}