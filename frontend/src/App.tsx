import axios from "axios";
import React, { useEffect, useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  const API = "http://127.0.0.1:8000/api/notes/";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get(API);
    setNotes(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newNotes = { title, content };

    try {
      if (editId) {
        await axios.put(`${API}${editId}/`, newNotes);
        alert("Note updated succesfully");
        setEditId(null);
      } else {
        await axios.post(API, newNotes);
        alert("Note added succesfully");
      }

      fetchData();
      setTitle("");
      setContent("");
    } catch (e) {
      console.log(e);
    }
  };

  const handleDelete = async (id) => {
    alert("Do you really want to delete");
    try {
      await axios.delete(`${API}${id}/`);
      fetchData();
    } catch (e) {
      console.log("Error deleting notes");
    }
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note.id);
  };

  const handleCancelEdit = () => {
    setTitle("");
    setContent("");
    setEditId(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes App</h1>
      <hr />
      <form action="" onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Title.."
          style={{ padding: "10px", fontSize: "1.2rem" }}
        />
        <br />
        <br />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your notes.."
          style={{ padding: "10px", fontSize: "1.2rem" }}
        ></textarea>
        <br />
        <br />
        <button
          type="submit"
          style={{
            padding: "10px",
            fontSize: "1.2rem",
            backgroundColor: editId ? "orange" : "green",
            color: "white",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {editId ? "Update Note" : "Add Note"}
        </button>
        {editId && (
          <button
            onClick={handleCancelEdit}
            type="button"
            style={{
              padding: "10px",
              fontSize: "1.2rem",
              marginLeft: "5px",
              backgroundColor: "#a38841",
              color: "white",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        )}
      </form>
      {/*  */}
      <div>
        <h2>Your Notes</h2>
        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {notes.map((note, index) => (
            <div
              key={note.id}
              style={{
                border: "1px solid gray",
                width: "200px",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column" }}>
                <h4>{note.title}</h4>
                <p>{note.content}</p>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => handleDelete(note.id)}
                    style={{
                      padding: "10px 15px",
                      cursor: "pointer",
                      backgroundColor: "rgb(250, 69, 69,0.7)",
                      borderRadius: "5px",
                    }}
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleEdit(note)}
                    style={{
                      padding: "10px 15px",
                      cursor: "pointer",
                      backgroundColor: "#f3b364",
                      borderRadius: "5px",
                    }}
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
