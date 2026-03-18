import { useState } from "react";

type Todo = {
  id: number;
  content: string;
  checked: boolean;
};

type TodoFormProps = {
  onAddTodo: (value: Todo) => void;
};



const TodoForm: React.FC<TodoFormProps> = ({ onAddTodo }) => {
  const [inputValue, setInputValue] = useState<string>("");

  const handleChange = (value: string) => {
  setInputValue(value);
};
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    if (!inputValue.trim()) return;

  onAddTodo({
    id: Date.now(),
    content: inputValue,
    checked: false
  });
  setInputValue("");
  };
  return (
    <>
      <section className="form">
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              style={{ color: "black" }}
              className="todo-input"
              autoComplete="off"
              value={inputValue}
              onChange={(event) => handleChange(event.target.value)}
            />
          </div>
          <div>
            <button type="submit" className="todo-btn">
              Add Task
            </button>
          </div>
        </form>
      </section>
    </>
  );
};

export default TodoForm;
