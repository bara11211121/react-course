import { useState } from "react";
interface todosInterface {
  id: number;
  text: string;
  isEditing: boolean;
}
export const DodoList = () => {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState<todosInterface[]>([]);

  const addTodo = () => {
    if (!inputValue.trim()) return;
    const newTodo: todosInterface = {
      id: Date.now(),
      text: inputValue,
      isEditing: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue("");
  };
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  const startEdit = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isEditing: true } : todo
      )
    );
  };
  const saveEdit = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isEditing: false } : todo
      )
    );
  };
  const handleEditChange = (id: number, newText: string) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  return (
    <div>
      <div>It's dodo list</div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="button" onClick={() => addTodo()}>
        新增
      </button>

      <div>
        <h4>check list here:</h4>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.isEditing ? (
                <>
                  <input
                    value={todo.text}
                    onChange={(e) => handleEditChange(todo.id, e.target.value)}
                  />
                  <button onClick={() => saveEdit(todo.id)}>儲存</button>
                </>
              ) : (
                <>
                  <span>{todo.text}</span>
                  <button onClick={() => deleteTodo(todo.id)}>X</button>
                  <button onClick={() => startEdit(todo.id)}>編輯</button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
