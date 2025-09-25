import TaskCard from './TaskCard';

// Accept the new prop
const KanbanBoard = ({ tasks, onUpdateTaskStatus }) => {
  // ... (columns logic remains the same)
  const columns = {
    TODO: tasks.filter((task) => task.status === 'TODO'),
    IN_PROGRESS: tasks.filter((task) => task.status === 'IN_PROGRESS'),
    DONE: tasks.filter((task) => task.status === 'DONE'),
  };


  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Object.entries(columns).map(([status, tasksInStatus]) => (
        <div key={status} className="bg-gray-800 p-4 rounded-lg">
          <h3 className="font-bold mb-4 text-center text-gray-400">
            {status.replace('_', ' ')}
          </h3>
          <div>
            {tasksInStatus.map((task) => (
              // Pass the prop down to TaskCard
              <TaskCard key={task.id} task={task} onUpdateStatus={onUpdateTaskStatus} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;