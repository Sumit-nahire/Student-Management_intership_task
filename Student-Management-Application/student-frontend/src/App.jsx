import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService.js";

const emptyForm = { name: "", email: "", course: "" };

function getErrorMessage(error) {
  const data = error.response?.data;
  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  if (data && typeof data === "object") return Object.values(data).join(", ");
  return "Could not connect to the server. Check that Spring Boot and MySQL are running.";
}

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadStudents = async () => {
    setLoading(true);
    try {
      const response = await getStudents();
      setStudents(response.data);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      if (editingId !== null) {
        await updateStudent(editingId, form);
        setMessage("Student details updated successfully.");
      } else {
        await addStudent(form);
        setMessage("Student added successfully.");
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadStudents();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course
    });
    setEditingId(student.id);
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    setMessage("");
    setError("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted successfully.");
      await loadStudents();
      if (editingId === id) handleCancel();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-mark">SM</div>
        <div>
          <h1>Student Management</h1>
          <p>Manage student information in one place</p>
        </div>
        <span className="api-status">Connected app</span>
      </header>

      <main className="content">
        <div className="welcome">
          <div>
            <span className="eyebrow">STUDENT PORTAL</span>
            <h2>Student dashboard</h2>
            <p>Add, view, update and delete student records.</p>
          </div>
          <div className="total-card">
            <span>Total students</span>
            <strong>{students.length}</strong>
          </div>
        </div>

        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}

        <StudentForm
          form={form}
          setForm={setForm}
          onSubmit={handleSubmit}
          editing={editingId !== null}
          onCancel={handleCancel}
        />

        <StudentList
          students={students}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />

        <footer>Student Management Application · React + Spring Boot + MySQL</footer>
      </main>
    </div>
  );
}

export default App;
