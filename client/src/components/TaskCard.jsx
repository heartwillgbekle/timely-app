const TaskCard = ({ task, onUpdateStatus }) => {
  const statusOrder = ['TODO', 'IN_PROGRESS', 'DONE'];
  const currentIndex = statusOrder.indexOf(task.status);

  const handleMoveLeft = () => {
    if (currentIndex > 0) {
      onUpdateStatus(task.id, statusOrder[currentIndex - 1]);
    }
  };

  const handleMoveRight = () => {
    if (currentIndex < statusOrder.length - 1) {
      onUpdateStatus(task.id, statusOrder[currentIndex + 1]);
    }
  };

  return (
    <div className="p-4 mb-4 bg-gray-700 rounded-lg shadow">
      <h4 className="font-semibold mb-2">{task.title}</h4>
      <div className="flex justify-between items-center">
        <button
          onClick={handleMoveLeft}
          disabled={currentIndex === 0}
          className="px-2 py-1 text-xs text-white bg-gray-600 rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          &larr; {/* Left Arrow */}
        </button>
        <span className="text-xs text-gray-400">{task.status.replace('_', ' ')}</span>
        <button
          onClick={handleMoveRight}
          disabled={currentIndex === statusOrder.length - 1}
          className="px-2 py-1 text-xs text-white bg-gray-600 rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          &rarr; {/* Right Arrow */}
        </button>
      </div>
    </div>
  );
};

export default TaskCard;