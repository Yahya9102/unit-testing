import { useState } from "react";
import { saveTodo } from "./saveTodo";



const createTodo = () => {
  const [title, setTitle] = useState("");

  const handleSave = () => {
    saveTodo(title);
    setTitle(""); // rensa input efter sparning
  };

  return (
    <div>
      <input
        type="text"
        value={title}
        placeholder="Skriv en todo..."
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={handleSave}>Spara</button>
    </div>
  );
}

export default createTodo;