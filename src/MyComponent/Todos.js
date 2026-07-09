import React from "react";

const Todos = (props) => {
  return (
    <div className="container my-3">
      <h3>Todos List</h3>

      {props.Todos.length === 0
        ? "No Todos to display"
        : props.Todos.map((todo) => {
            return (
              <div className="card my-3 p-3" key={todo.sno}>
                <h4>{todo.title}</h4>
                <p>{todo.desc}</p>

                <button
                  className="btn btn-danger"
                  style={{ width: "113px" }}
                  onClick={() => props.onDelete(todo)}
                >
                  Delete
                </button>
              </div>
            );
          })}
    </div>
  );
};

export default Todos;
