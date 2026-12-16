function StudentList({ students, onEdit, onDelete, loading }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>Student records</h2>
          <p>All students saved in the database.</p>
        </div>
        <span className="count">{students.length} students</span>
      </div>

      {loading ? (
        <p className="notice">Loading student records...</p>
      ) : students.length === 0 ? (
        <p className="empty">No students found. Add your first student above.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>#{student.id}</td>
                  <td className="student-name">{student.name}</td>
                  <td>{student.email}</td>
                  <td><span className="course-tag">{student.course}</span></td>
                  <td className="actions">
                    <button className="edit-btn" onClick={() => onEdit(student)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => onDelete(student.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;
