import { useState, useEffect } from "react";

function App() {
  const [value, setValue] = useState(0);
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div>
      <div style={{ marginBottom: "30px" }}>
        <h2>значение: {value}</h2>
        <button onClick={() => setValue(value + 5)}>+5</button>
        <button onClick={() => setValue(value - 5)}>-5</button>
        <button onClick={() => setValue(0)}>сброс</button>
      </div>

      <div>
        <input
          type="text"
          placeholder="введите текст"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: "5px", fontSize: "16px", width: "200px" }}
        />
        <p>поиск: {debounced}</p>
      </div>
    </div>
  );
}

export default App;
