import React, { useState } from "react";

const TakeTodo = (props) => {
  const { data, setData } = props;

  const [task, setTask] = useState("");

  const submithandler = (e) => {
    e.preventDefault();
  };

  const addTask = () => {
    if (task.trim() === "") return;   
   const todoObj = {
      text: task,
      completed: false
    };

    setData([...data, todoObj]);
    localStorage.setItem("tasks", JSON.stringify([...data, todoObj]));
    setTask("");  
  };

  return (
    <div className="todo-wrap">
      <h1>Task Tracker</h1>

      <form onSubmit={submithandler}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button type="button" onClick={addTask}>
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TakeTodo;
