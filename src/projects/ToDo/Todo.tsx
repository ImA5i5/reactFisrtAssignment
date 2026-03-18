import { useState } from "react";
import "./Todo.css";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import TodoDate from "./TodoDate";

type TodoType = {
  id: number;
  content: string;
  checked: boolean;
};
const localStroageSaveData="todo"
const Todo = () => {
   //const [task, setTask] = useState<TodoType[]>([])
  const [task, setTask] = useState<TodoType[]>(()=>{
    const todoData=localStorage.getItem(localStroageSaveData)
    if(!todoData) return[]
    return JSON.parse(todoData)
  });

  const handleSubmit = (inputValue: TodoType) => {
    const { id, content, checked } = inputValue;
    //validation
    //if check if the input field is empty or not
    if (!content) return;
    //to check if the data is already existing or not
    //if (task.includes(inputValue)){}

    const ifTodoContentMatch = task.find(
      (curTask) => curTask.content === content,
    );

    if (ifTodoContentMatch) return;

    setTask((prev) => [...prev, { id, content, checked }]);
  };

  //handleCheckTodo
 const handleCheckTodo = (content: string) => {
  const updatedTask = task.map((curTask) =>
    curTask.content === content
      ? { ...curTask, checked: !curTask.checked }
      : curTask
  );

  setTask(updatedTask);
};

  //one task delete
  const handleDeleteTodo = (value: string) => {
    const updatedTask = task.filter((curTask) => curTask.content !== value);
    setTask(updatedTask);
  };

  //all clear task
  const handleClearAll = () => {
    setTask([]);
  };

  //save localstroage
   localStorage.setItem("todo",JSON.stringify(task))

  return (
    <>
      <section className="todo-container">
        <header>
          <h1>Todo List</h1>
          <TodoDate />
        </header>
        <TodoForm onAddTodo={handleSubmit} />
        <section className="myUnOrdList">
          <ul>
            {task?.map((curTask) => {
              return (
                <TodoList
                  key={curTask.id}
                  data={curTask.content}
                  checked={curTask.checked}
                  onHandleDeleteTodo={handleDeleteTodo}
                  onHandleCheckedTodo={handleCheckTodo}
                />
              );
            })}
          </ul>
        </section>
        <section>
          <button className="clear-btn" onClick={handleClearAll}>
            Clear All
          </button>
        </section>
      </section>
    </>
  );
};

export default Todo;
