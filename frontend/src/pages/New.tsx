import { useState } from "react";
import { createTask } from "@/api/tasks";
import { getApiError } from "@/utils/error";
import type { ApiErrors } from "@/types/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Modal from "@/components/Modal";
import TaskForm from "@/components/TaskForm";
import Button from "@/components/Button";
import Layout from "@/components/Layout";

export default function New() {
    const navigate = useNavigate();

    const [errors, setErrors] = useState<ApiErrors>({});
    const [loading, setLoading] = useState(false);

    const [isOpen, setIsOpen] = useState(false);
    const [isDirty, setIsDirty] = useState(false);

    const handleCreate = async (data: any) => {
        setErrors({});
        setLoading(true);

        try {
            await createTask(data);
            toast.success("Task created successfully");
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
                onSubmit={handleCreate}
                errors={errors}
                loading={loading}
                onChange={() => setIsDirty(true)}
            />
        </Layout>
    );
}