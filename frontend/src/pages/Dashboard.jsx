import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [workouts, setWorkouts] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const token = localStorage.getItem("token");

  // GET WORKOUTS
  const fetchWorkouts = async () => {
    try {
      const res = await API.get("/workouts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setWorkouts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // CREATE WORKOUT
  const createWorkout = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/workouts",
        {
          title,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      setDescription("");

      fetchWorkouts();
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE WORKOUT
  const deleteWorkout = async (id) => {
    try {
      await API.delete(`/workouts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchWorkouts();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchWorkouts();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard</h1>

      <form onSubmit={createWorkout}>
        <input
          type="text"
          placeholder="Workout Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Add Workout</button>
      </form>

      <hr />

      <h2>My Workouts</h2>

      {workouts.map((workout) => (
        <div key={workout._id}>
          <h3>{workout.title}</h3>

          <p>{workout.description}</p>

          <p>Status: {workout.status}</p>

          <button onClick={() => deleteWorkout(workout._id)}>
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Dashboard;