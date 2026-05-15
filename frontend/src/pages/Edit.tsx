import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTask, updateTask } from "@/api/tasks";
import type { Task } from "@/types/task";
import type { ApiErrors } from "@/types/api";
import { getApiError } from "@/utils/error";
import toast from "react-hot-toast";
import Modal from "@/components/Modal";
import TaskForm from "@/components/TaskForm";
import Button from "@/components/Button";
import Layout from "@/components/Layout";

export default function Edit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [task, setTask] = useState<Task | null>(null);
    const [errors, setErrors] = useState<ApiErrors>({});
    const [loading, setLoading] = useState(false);

    const [isOpen, setIsOpen] = useState(false);
    const [isDirty, setIsDirty] = useState(false);

    useEffect(() => {
        const loadTask = async () => {
            if (!id) return;

            const data = await getTask(id);
            setTask(data);
        };

        loadTask();
    }, [id]);

    const handleUpdate = async (data: any) => {
        if (!id) return;

        setErrors({});
        setLoading(true);

        try {
            await updateTask(Number(id), data);
            toast.success("Task updated");
            navigate("/");
        } catch (error) {
            setErrors(getApiError(error));
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        if (isDirty) {
            setIsOpen(true);
        } else {
            navigate("/");
        }
    };

    if (!task) return <p>Loading...</p>;

    return (
        <Layout>
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <h1>Discard changes?</h1>
                <p>Unsaved changes will be lost. Are you sure?</p>

                <div className="flex justify-between">
                    <Button onClick={() => setIsOpen(false)}>
                        Keep editing
                    </Button>

                    <Button
                        variant="danger"
                        onClick={() => {
                            setIsOpen(false);
                            navigate("/");
                        }}
                    >
                        Discard
                    </Button>
                </div>
            </Modal>

            <Button variant="danger" onClick={handleBack}>Back</Button>

            <TaskForm
                initialData={task}
                onSubmit={handleUpdate}
                errors={errors}
                loading={loading}
                onChange={() => setIsDirty(true)}
            />
        </Layout>
    );
}