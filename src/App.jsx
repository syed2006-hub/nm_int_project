import { useState } from "react";
import "./App.css";

function App() {
  // Dummy in-memory data (like Express students array)
  const [students, setStudents] = useState([
    { id: 1, name: "Arun", dept: "CSE", age: 23 },
    { id: 2, name: "Bala", dept: "ECE", age: 22 },
    { id: 3, name: "Priya", dept: "IT", age: 21 }
  ]);

  const [form, setForm] = useState({ name: "", dept: "", age: "" });
  const [editId, setEditId] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // CREATE / UPDATE student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.dept || !form.age) {
      alert("All fields are required");
      return;
    }

    if (editId === null) {
      // CREATE
      const newStudent = {
        id: students.length ? students[students.length - 1].id + 1 : 1,
        name: form.name,
        dept: form.dept,
        age: Number(form.age)
      };
      setStudents([...students, newStudent]);
    } else {
      // UPDATE
      setStudents(
        students.map((s) =>
          s.id === editId ? { ...s, ...form, age: Number(form.age) } : s
        )
      );
      setEditId(null);
    }

    setForm({ name: "", dept: "", age: "" });
  };

  // EDIT
  const handleEdit = (student) => {
    setForm(student);
    setEditId(student.id);
  };

  // DELETE
  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Management (Dummy)</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="dept"
          placeholder="Department"
          value={form.dept}
          onChange={handleChange}
        />
        <input
          name="age"
          placeholder="Age"
          type="number"
          value={form.age}
          onChange={handleChange}
        />
        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <hr />

      {/* READ */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Dept</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.dept}</td>
              <td>{s.age}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
