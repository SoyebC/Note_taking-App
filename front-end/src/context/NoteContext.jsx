import React, { createContext, useEffect, useState } from "react";
import BACKEND_URL from "../api/Url";

export const NoteContext = createContext();

export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);

  /* =========================
     GET ALL NOTES
  ========================== */
  const getNotes = async () => {
    try {
      setLoading(true);

      const response = await BACKEND_URL.get("/get-notes");

      // Expected backend response:
      // {
      //   success: true,
      //   data: [ { _id, title, content } ],
      //   message: "notes fetched successfully"
      // }

      if (Array.isArray(response?.data?.data)) {
        setNotes(response.data.data);
      } else {
        console.warn("Notes data is not an array");
        setNotes([]);
      }
    } catch (error) {
      console.error("❌ Error fetching notes:", error);
      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     CREATE NOTE
  ========================== */
  const createNotes = async (note) => {
    try {
      const response = await BACKEND_URL.post("/create-notes", note);

      // Expected backend response:
      // {
      //   success: true,
      //   data: { _id, title, content },
      //   message: "note created successfully"
      // }

      const newNote = response?.data?.data;

      if (!newNote) {
        throw new Error("Invalid create note response");
      }

      // instant UI update
      setNotes((prev) => [newNote, ...prev]);

      return newNote;
    } catch (error) {
      console.error("❌ Error creating note:", error);
      throw error;
    }
  };

  /* =========================
     UPDATE NOTE
  ========================== */
  const updateNotes = async (id, note) => {
    try {
      const response = await BACKEND_URL.put(`/update-notes/${id}`, note);

      const updatedNote = response?.data?.data;

      if (!updatedNote) {
        throw new Error("Invalid update note response");
      }

      setNotes((prev) =>
        prev.map((n) => (n._id === id ? updatedNote : n))
      );

      return updatedNote;
    } catch (error) {
      console.error("❌ Error updating note:", error);
      throw error;
    }
  };

  /* =========================
     DELETE NOTE
  ========================== */
  const deleteNotes = async (id) => {
    try {
      await BACKEND_URL.delete(`/delete-notes/${id}`);

      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (error) {
      console.error("❌ Error deleting note:", error);
      throw error;
    }
  };

  /* =========================
     LOAD NOTES ON APP START
  ========================== */
  useEffect(() => {
    getNotes();
  }, []);

  return (
    <NoteContext.Provider
      value={{
        notes,
        loading,
        getNotes,
        createNotes,
        updateNotes,
        deleteNotes,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
};
