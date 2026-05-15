import { useEffect, useState } from "react";
import type { Task } from "@/types/task";
import { deleteTask, getTasks } from "@/api/tasks";
import { Link } from "react-router-dom";
import Modal from "@/components/Modal";
import toast from "react-hot-toast";
import TaskList from "@/components/TaskList";
import Button from "@/components/Button";
import Layout from "@/components/Layout";
import Header from "@/components/Header";


export default function Home() {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const openDeleteModal = (task: Task) => {
    setSelectedTask(task);
    setIsDeleteOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedTask) return;

    try {
      await deleteTask(selectedTask.id);

      setTasks(prev =>
        prev.filter(task => task.id !== selectedTask.id)
      );

      setIsDeleteOpen(false);
      setSelectedTask(null);
      toast.success("Deleted Task");
    } catch (error) {
      console.error("Error deleting task", selectedTask);
    }
  };


  useEffect(() => {
    const fetchTasks = async () => {

      try {
        const data = await getTasks();
        setTasks(data);
      } catch (error) {
        console.error("Error fetching tasks", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <Layout>
      <Header />

      <Modal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)}>
        <h2>Delete Task</h2>

        <p>
          Are you sure you want to delete{" "}
          <strong>{selectedTask?.title}</strong>?
        </p>
        <div className="flex justify-between">
          <Button onClick={() => setIsDeleteOpen(false)}>
            Cancel
          </Button>

          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Modal>

      <div className="flex justify-between">
        <Button>
          <Link to="/new">New Task</Link>
        </Button>
      </div>
      <br />

      <TaskList
        tasks={tasks}
        onDelete={openDeleteModal}
      />
    </Layout>
  );
}

