function StudentForm({ form, setForm, onSubmit, editing, onCancel }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>{editing ? "Update student" : "Add a student"}</h2>
          <p>Enter the student's details below.</p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="student-form">
        <label>
          Student name
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Sumit Nahire"
            maxLength="100"
            required
          />
        </label>

        <label>
          Email address
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="student@example.com"
            required
          />
        </label>

        <label>
          Course
          <input
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
            placeholder="e.g. MSc Computer Science"
            maxLength="100"
            required
          />
        </label>

        <div className="form-actions">
          <button className="primary-btn" type="submit">
            {editing ? "Save changes" : "Add student"}
          </button>
          {editing && (
            <button className="secondary-btn" type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
