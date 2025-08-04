import React, { useState } from 'react';

function Typing() {
  const [name, setName] = useState('');

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Enter name"
        className="border rounded px-4 py-2 mb-2 text-black"
        onChange={(e) => setName(e.target.value)}
      />
      <p className="text-lg font-medium">Typing : <span className="text-blue-600">{name}</span></p>
    </div>
  );
}

export default Typing;
