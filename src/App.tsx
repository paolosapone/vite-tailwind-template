import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="grid min-h-svh place-items-center bg-neutral-900 text-white">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Vite + React + Tailwind</h1>
        <button
          type="button"
          className="cursor-pointer rounded-lg bg-violet-600 px-4 py-2 font-medium hover:bg-violet-500"
          onClick={() => setCount((c) => c + 1)}
        >
          Count is {count}
        </button>
      </div>
    </div>
  );
}

export default App;
