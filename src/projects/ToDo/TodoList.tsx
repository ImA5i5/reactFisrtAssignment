import { ArchiveX, Check } from "lucide-react";

type TodoListProps = {
  data: string;
  checked:boolean;
  onHandleDeleteTodo: (value: string) => void;
  onHandleCheckedTodo:(value:string)=>void
};

const TodoList: React.FC<TodoListProps> = ({ data, onHandleDeleteTodo,checked,onHandleCheckedTodo }) => {
  return (
    <>
      <li className="todo-item">
        <span className={checked ? "checkList" : "notCheckList"}>{data}</span>
        <button className="check-btn" onClick={()=>onHandleCheckedTodo(data)}>
          <Check />
        </button>
        <button className="delete-btn" onClick={() => onHandleDeleteTodo(data)}>
          <ArchiveX />
        </button>
      </li>
    </>
  );
};

export default TodoList;
