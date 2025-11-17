import { useState, useEffect } from "react";
import "./App.css";

/*
  • useState:
      - React’s useState hook lets us create state variables inside a function component.
      - These variables store data that can change over time (like form inputs).
      - When state changes, React automatically re-renders the component to show the new data.
*/

function App() {
  // create a state variable for each input field
  const [taskTitle, setTaskTitle] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null); // null = creating new

  // load saved tasks on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(stored);
  }, []);

  // this handles the form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    const taskData = { taskTitle, date, details };

    if (taskTitle === "") {
      alert("Task Title is required.");
      return;
    }
    if (date === "") {
      alert("Date is required.");
      return;
    }
    if (details === "") {
      alert("Details are required.");
      return;
    }

    if (editingIndex === null) {
      // add new
      const updated = [...tasks, taskData];
      setTasks(updated);
      localStorage.setItem("tasks", JSON.stringify(updated));
      console.log("Saved:", taskData);
    } else {
      // update existing
      const updated = [...tasks];
      updated[editingIndex] = taskData;
      setTasks(updated);
      localStorage.setItem("tasks", JSON.stringify(updated));
      console.log("Updated index", editingIndex, taskData);
      setEditingIndex(null);
    }

    setTaskTitle("");
    setDate("");
    setDetails("");
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
    // if we deleted the item currently being edited, cancel edit
    if (editingIndex === index) {
      handleCancel();
    } else if (editingIndex != null && index < editingIndex) {
      // adjust editingIndex if an earlier item was removed
      setEditingIndex((prev) => (prev != null ? prev - 1 : prev));
    }
  };

  const startEdit = (index) => {
    const t = tasks[index];
    setTaskTitle(t.taskTitle || "");
    setDate(t.date || "");
    setDetails(t.details || "");
    setEditingIndex(index);
    // scroll to form (optional)
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setEditingIndex(null);
    setTaskTitle("");
    setDate("");
    setDetails("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center py-12">
      <div className="w-full max-w-md">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-8 w-full"
        >
          <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            TASK MANAGER
          </h1>

          <input
            type="text"
            placeholder="Task Title"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            name="title"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            name="date"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <textarea
            placeholder="Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            name="details"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 mb-6 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
          ></textarea>

          {editingIndex === null ? (
            <button
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 rounded-lg transition-colors"
              type="submit"
            >
              Add Task
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition-colors"
                type="submit"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </form>

        {/* Saved tasks */}
        <div className="mt-6 bg-white shadow rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            Saved Tasks
          </h2>

          {tasks.length === 0 ? (
            <p className="text-gray-500">No tasks added yet.</p>
          ) : (
            <ul className="space-y-4">
              {tasks.map((t, i) => (
                <li
                  key={i}
                  className="border border-gray-200 rounded-lg p-3 flex justify-between items-start"
                >
                  <div>
                    <div className="font-medium text-gray-800">
                      {t.taskTitle || "Untitled"}
                    </div>
                    <div className="text-sm text-gray-500">
                      {t.date ? `Due: ${t.date}` : "No date"}
                    </div>
                    {t.details && (
                      <div className="mt-2 text-sm text-gray-600">
                        {t.details}
                      </div>
                    )}
                  </div>

                  <div className="ml-4 flex-shrink-0 flex flex-col gap-2">
                    <button
                      onClick={() => startEdit(i)}
                      className="text-sm text-blue-600 px-3 py-1 rounded hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTask(i)}
                      className="text-sm bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
