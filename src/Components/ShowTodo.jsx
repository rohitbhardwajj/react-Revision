import React, { useEffect } from "react";

const ShowTodo = (props) => {
  const { data, setData } = props;

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setData(savedTasks);
    }
  }, [data, setData]);

  const deleteTask = (e) => {
    console.log(e);
  };
 
  return (
    <div className="task-wrapper">
      {data.map((e, idx) => {
        return (
          <div key={idx} className={ e.completed ? "green" : "tasks"}>
            <l className="l">
              <li>{e.text}</li>
              <button
                onClick={()=>{
                    e.completed = true;
                    localStorage.setItem("tasks", JSON.stringify([...data]));
                }}
              className="done">{e.completed ? "Completed" : "Mark as Completed"}</button>
              <button
                onClick={() => {
                  const filteredData = data.filter(
                    (item, index) => index !== idx
                  );
                  setData(filteredData);
                  localStorage.setItem("tasks", JSON.stringify(filteredData));
                }}
                className="delete"
                id={idx}
              >
                Delete
              </button>
            </l>
          </div>
        );
      })}
    </div>
  );
};

export default ShowTodo;
