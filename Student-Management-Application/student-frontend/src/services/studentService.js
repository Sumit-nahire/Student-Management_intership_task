import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/students",
  headers: { "Content-Type": "application/json" }
});

export const getStudents = () => API.get("");
export const addStudent = (student) => API.post("", student);
export const updateStudent = (id, student) => API.put(`/${id}`, student);
export const deleteStudent = (id) => API.delete(`/${id}`);
