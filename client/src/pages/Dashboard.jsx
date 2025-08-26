import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState("");
  const [editingHabitId, setEditingHabitId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const token = localStorage.getItem("token");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  useEffect(() => {
    if (!token) {
      console.error("No token found");
      return;
    }

    axios
      .get("http://localhost:5000/api/habits", config)
      .then((res) => setHabits(res.data))
      .catch((err) => console.error("Error fetching habits:", err));
  }, [token]);

  const handleAddHabit = async () => {
    if (newHabit.trim() === "") return;

    try {
      const res = await axios.post(
        "http://localhost:5000/api/habits",
        { title: newHabit },
        config
      );
      setHabits([...habits, res.data]);
      setNewHabit("");
    } catch (err) {
      console.error("Error adding habit:", err);
    }
  };

  const handleDeleteHabit = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/habits/${id}`, config);
      setHabits(habits.filter((habit) => habit._id !== id));
    } catch (err) {
      console.error("Error deleting habit:", err);
    }
  };

  const handleEdit = (habit) => {
    setEditingHabitId(habit._id);
    setEditTitle(habit.title);
  };

  const handleUpdateHabit = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/habits/${id}`,
        { title: editTitle },
        config
      );
      setHabits(
        habits.map((habit) =>
          habit._id === id ? { ...habit, title: res.data.title } : habit
        )
      );
      setEditingHabitId(null);
      setEditTitle("");
    } catch (err) {
      console.error("Error updating habit:", err);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Your Habits</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          placeholder="New habit"
          className="p-2 border rounded w-full"
        />
        <button
          onClick={handleAddHabit}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {habits.map((habit) => (
          <li
            key={habit._id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            {editingHabitId === habit._id ? (
              <>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="border p-1 rounded w-full mr-2"
                />
                <button
                  onClick={() => handleUpdateHabit(habit._id)}
                  className="text-green-600 font-semibold mr-2"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingHabitId(null)}
                  className="text-gray-500"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span>{habit.title}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(habit)}
                    className="text-blue-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteHabit(habit._id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
