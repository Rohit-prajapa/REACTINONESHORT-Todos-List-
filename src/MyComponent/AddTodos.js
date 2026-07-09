import React, { useState } from "react";

const AddTodos = (props) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

 const submit = (e) => {
  e.preventDefault();

  if (!title || !desc) {
    alert("Title or Description cannot be blank");
    return;
  }

  props.addTodo(title, desc);

  setTitle("");
  setDesc("");
}; 

  return (
    <div className="container my-3">
      <h3>Add a Todo</h3>

      <form onSubmit={submit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Todo Title
          </label>

          <input
            type="text"
            className="form-control"
            id="title"
            placeholder="Enter Todo Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="desc" className="form-label">
            Todo Description
          </label>

          <textarea
            className="form-control"
            id="desc"
            rows="3"
            placeholder="Enter Todo Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          ></textarea>
        </div>

        <button type="submit" className="btn btn-success">
          Add Todo
        </button>
      </form>
    </div>
  );
};

export default AddTodos;