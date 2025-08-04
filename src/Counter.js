import React, { useState } from "react";

function Counter() {
  const [count, Setcount] = useState(5);

  function handleCheck() {
    Setcount(count + 5);
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Count : {count}</h2>
      <button
        onClick={handleCheck}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Increase
      </button>
    </div>
  );
}

export default Counter;
