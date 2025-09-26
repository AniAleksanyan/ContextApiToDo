import { createContext, useState } from "react";
import type { ReactNode, ChangeEvent, FormEvent } from "react";
import type { ITodo } from "../shared/types";

interface TodoContextType {
  text: string;
  todos: ITodo[];
  changeText: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  handleRemove: (id: number) => void;
  handleChangeIsDone: (id: number) => void;
  handleEdit: (id: number, changedTitle: string) => void;
}

export const TodoContext = createContext<TodoContextType | undefined>(
  undefined
);

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [text, setText] = useState<string>("");
  const [todos, setTodos] = useState<ITodo[]>([]);

  const changeText = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (text.trim()) {
      setTodos((prev) => [
        { id: Date.now(), title: text, isDone: false },
        ...prev,
      ]);
      setText("");
    }
  };

  const handleRemove = (id: number) => {
    setTodos((todos) => todos.filter((todo) => todo.id !== id));
  };

  const handleChangeIsDone = (id: number) => {
    setTodos((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  const handleEdit = (id: number, changedTitle: string) => {
    setTodos((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, title: changedTitle } : todo
      )
    );
  };

  return (
    <TodoContext.Provider
      value={{
        text,
        todos,
        changeText,
        handleSubmit,
        handleRemove,
        handleChangeIsDone,
        handleEdit,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};