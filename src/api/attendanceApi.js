import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const markAttendance = (data) => API.post("/attendance", data);
export const getAttendanceByEmployee = (id) =>
  API.get(`/attendance/employee/${id}`);
