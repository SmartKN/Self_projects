import { useState } from "react";

function ToDoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editID, setEditID] = useState(null);

  const handleAddOrUpdate = () => {
    if (task.trim() === "") return;

    if (isEditing) {
      setTasks(tasks.map((t)=>t.id === editID ? {...t,text:task.trim()} : t))
      setIsEditing(false);
      setEditID(null);
    } else {
      setTasks([...tasks, { id: Date.now(), text: task.trim() }]);
    }
    setTask("");
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleEdit = (t) => {
    setTask(t.text);
    setEditID(t.id);
    setIsEditing(true);
  };

  return (
    <>
      <h1>To Do List</h1>
      <input
        type="text"
        placeholder="Enter the text"
        onChange={(e) => setTask(e.target.value)}
        value={task}
      />
      <button onClick={handleAddOrUpdate}>{isEditing ? "Update" : "Submit"}</button>

      {tasks.map((data) => (
        <div key={data.id}>
          <p>{data.text}</p>
          <button onClick={() => handleEdit(data)}>Edit</button>
          <button onClick={() => handleDelete(data.id)}>Delete</button>
        </div>
      ))}
    </>
  );
}

export default ToDoList;


