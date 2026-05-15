import { useState, useEffect } from "react";
import type { Task, TaskCreateDTO, TaskUpdateDTO } from "@/types/task";
import type { ApiErrors } from "@/types/api";
import { renderFieldError } from "@/utils/error";
import Button from "./Button";
import Input from "./Input";
import Checkbox from "./Checkbox";

type Props = {
  initialData?: Task;
  onSubmit: (data: TaskCreateDTO | TaskUpdateDTO) => Promise<void>;
  errors: ApiErrors;
  loading: boolean;
  onChange?: () => void;
};

export default function TaskForm({
  initialData,
  onSubmit,
  errors,
  loading,
  onChange,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [is_completed, setIsCompleted] = useState(false);

  const isEdit = !!initialData;

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setIsCompleted(initialData.is_completed);
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await onSubmit({
      title,
      description,
      is_completed,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="text-base font-semibold">
      <div className="flex justify-center">
        <h2>{isEdit ? "Edit Task" : "New Task"}</h2>
      </div>

      <div>
        <Input
          label="Title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            onChange?.();
          }}
        />
        {renderFieldError(errors, "title")}
      </div>

      <div>
        <Input
          as="textarea"
          label="Description"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            onChange?.();
          }}
        />
        {renderFieldError(errors, "description")}
      </div>

      {isEdit && (
        <div>
          <Checkbox
            label="Completed"
            checked={is_completed}
            onChange={(e) => {
              setIsCompleted(e.target.checked);
              onChange?.();
            }}
          />
        </div>
      )}

      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : isEdit ? "Update" : "Save"}
      </Button>
    </form>
  );
}
