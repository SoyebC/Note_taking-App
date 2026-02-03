import api from "./interceptors";

export const getNotes = () => api.get("/api/v2/notes/get-notes");

export const createNote = (data) => api.post("/api/v2/notes/create", data);
