import { useState } from "react";

type Todo = {
  id: number;
  title: string;
};

export default function App() {
  const [todos, settodos] = useState<Todo[]>([]);
  const [input, setinput] = useState("");
  const addTodos = () => {
    if (input === "") {
      return;
    }

    const newTodos: Todo = {
      id: Date.now(),
      title: input,
    };

    settodos([...todos, newTodos]);
    setinput("");
  };

  return (
    <div className="flex flex-col bg-gray-100 items-center p-3 max-w-md w-full mx-auto min-h-screen justify-center">
      <h1 className="text-5xl my-4">mini-Todo</h1>

      <div className="my-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setinput(e.target.value)}
          className="border"
          placeholder="入力"
        />

        <button onClick={addTodos}>追加</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="">
            <span>{todo.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
