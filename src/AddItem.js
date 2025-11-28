import React, { useState } from 'react';

function AddItem({ addItem }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addItem(input);
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter an item"
      />
      <button type="submit">Add Item</button>
    </form>
  );
}

export default AddItem;