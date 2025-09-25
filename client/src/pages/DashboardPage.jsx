import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import KanbanBoard from '../components/KanbanBoard';
import CreateTaskModal from '../components/CreateTaskModal';

const DashboardPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get('/projects');
        setProjects(response.data);
      } catch (err) {
        setError('Failed to fetch projects.');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleTaskCreated = (newTask) => {
    setProjects((prevProjects) =>
      prevProjects.map((p) =>
        p.id === newTask.projectId
          ? { ...p, tasks: [...p.tasks, newTask] }
          : p
      )
    );
  };

  const handleUpdateTaskStatus = async (taskId, newStatus) => {
    try {
      const response = await api.patch(`/tasks/${taskId}`, { status: newStatus });
      const updatedTask = response.data;
      
      setProjects((prevProjects) =>
        prevProjects.map((p) => ({
          ...p,
          tasks: p.tasks.map((t) =>
            t.id === taskId ? updatedTask : t
          ),
        }))
      );
    } catch (err) {
      console.error("Failed to update task status", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) return <p className="text-center text-white mt-8">Loading...</p>;
  if (error) return <p className="text-center text-red-500 mt-8">{error}</p>;

  const firstProject = projects[0];

  return (
    <div className="p-4 md:p-8 bg-gray-900 min-h-screen text-white">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          {firstProject && <h2 className="text-xl text-gray-400">{firstProject.name}</h2>}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            + New Task
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 font-bold text-white bg-red-600 rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </header>

      {firstProject ? (
        <KanbanBoard tasks={firstProject.tasks} onUpdateTaskStatus={handleUpdateTaskStatus} />
      ) : (
        <p>You haven't created any projects yet.</p>
      )}

      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projectId={firstProject?.id}
        onTaskCreated={handleTaskCreated}
      />
    </div>
  );
};

export default DashboardPage;