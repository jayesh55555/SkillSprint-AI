function WeekCard({ week, completed, onToggleComplete }) {
  return (
    <div
      className={`border rounded-lg p-6 transition-all ${
        completed
          ? 'bg-green-50 border-green-300 opacity-75'
          : 'bg-white border-gray-200 hover:shadow-md'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center flex-1">
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold mr-3 ${
              completed
                ? 'bg-green-600 text-white'
                : 'bg-blue-600 text-white'
            }`}
          >
            Week {week.week_number}
          </span>
          <h3 className={`text-xl font-semibold ${
            completed ? 'text-gray-600 line-through' : 'text-gray-800'
          }`}>
            {week.focus_title}
          </h3>
          {completed && (
            <span className="ml-3 text-green-600">
              ✓
            </span>
          )}
        </div>
        
        <button
          onClick={onToggleComplete}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            completed
              ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {completed ? 'Mark Incomplete' : 'Mark Complete'}
        </button>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">📚 Topics:</h4>
        <ul className="list-disc list-inside space-y-1">
          {week.topics_json.map((topic, idx) => (
            <li key={idx} className={completed ? 'text-gray-500' : 'text-gray-600'}>
              {topic}
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">✅ Practice Tasks:</h4>
        <ul className="list-disc list-inside space-y-1">
          {week.tasks_json.map((task, idx) => (
            <li key={idx} className={completed ? 'text-gray-500' : 'text-gray-600'}>
              {task}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center">
        <span
          className={`px-3 py-1 rounded-full font-medium text-sm ${
            completed
              ? 'bg-gray-200 text-gray-600'
              : 'bg-purple-100 text-purple-800'
          }`}
        >
          🎯 Target: {week.target_problems} problems
        </span>
      </div>
    </div>
  )
}

export default WeekCard
