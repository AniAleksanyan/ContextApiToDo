import type { ITodo } from "../shared/types";
import { useState, type ChangeEvent, useContext } from "react";
import { TodoContext } from "../context/ToDoContext.tsx";

type Props = {
  todo: ITodo;
};

const Todo = ({ todo }: Props) => {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("Todo must be used within TodoProvider");

  const { handleChangeIsDone, handleRemove, handleEdit } = ctx;

  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);

  const handleSave = () => {
    if (editText.trim()) {
      handleEdit(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.isDone}
        onChange={() => handleChangeIsDone(todo.id)}
      />

      {isEditing ? (
        <>
          <input
            value={editText}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setEditText(e.target.value)
            }
            autoFocus
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <span>{todo.title}</span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}

      <button onClick={() => handleRemove(todo.id)}>X</button>
    </li>
  );
};

export default Todo;