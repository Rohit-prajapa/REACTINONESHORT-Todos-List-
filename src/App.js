import React, { useState } from "react";
import "./App.css";

import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

import Header from "./MyComponent/Header";
import AddTodos from "./MyComponent/AddTodos";
import Todos from "./MyComponent/Todos";
import Footer from "./MyComponent/footer";
import About from "./MyComponent/about";

function App() {
  const [todoItems, setTodoItems] = useState([
    {
      sno: 1,
      title: "Go to the Market",
      desc: "Buy vegetables, fruits, and groceries.",
    },
    {
      sno: 2,
      title: "Complete React Project",
      desc: "Finish the Todo List project and test all features.",
    },
    {
      sno: 3,
      title: "Practice DSA",
      desc: "Solve at least 5 LeetCode problems today.",
    },
    {
      sno: 4,
      title: "Workout",
      desc: "Go to the gym and complete a 45-minute workout.",
    },
  ]);

  const addTodo = (title, desc) => {
    let sno;

    if (todoItems.length === 0) {
      sno = 1;
    } else {
      sno = todoItems[todoItems.length - 1].sno + 1;
    }

    const myTodo = {
      sno: sno,
      title: title,
      desc: desc,
    };

    setTodoItems([...todoItems, myTodo]);
  };

  const deleteTodo = (todo) => {
    setTodoItems(
      todoItems.filter((e) => {
        return e !== todo;
      })
    );
  };

  return (
    <Router>
      <Header title="My Todo List" searchBar={true} />

      <Switch>
        <Route
          exact
          path="/"
          render={() => {
            return (
              <>
                <AddTodos addTodo={addTodo} />
                <Todos Todos={todoItems} onDelete={deleteTodo} />
              </>
            );
          }}
        />

        <Route exact path="/about">
          <About />
        </Route>
      </Switch>

      <Footer />
    </Router>
  );
}

export default App;