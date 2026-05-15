import type { Task } from "@/types/task";
import { Link } from "react-router-dom";
import Button from "./Button";

type Props = {
  task: Task;
  onDelete: (task: Task) => void;
};

export default function TaskItem({ task, onDelete }: Props) {
  return (
    <div className="bg-white border rounded-md p-4 shadow-sm">
      <div className="felx flex-col justify-between">

        <div className="text-base text-gray-900 capitalize">
          {task.is_completed ? (
            <h1 className="text-sm"><s>{task.title}</s></h1>
          ) : (
            <h1 className="text-xl">{task.title}</h1>
          )}

          <p className="text-gray-500">{task.description}</p>

          <p>
            {new Date(task.created_at).toLocaleDateString()}
          </p>
        </div>

        <div className="flex justify-end gap-2 mt-4">

          <Link to={`/edit/${task.id}`}>
            <Button>Edit</Button>
          </Link>

          <br />

          <Button variant="danger" onClick={() => onDelete(task)}>
            Delete
          </Button>

        </div>

      </div>
    </div>
  );
}