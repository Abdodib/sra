 import React, { useState } from 'react';
  import AddItem from './AddItem';
  import ItemList from './ItemList';
  function App() {
    const [items, setItems] = useState([]);
    /*before use react dev tool 
    const addItem = (item) => {
      items.push(item);
      setItems(items); 
    };*/
    //after use react dev tool 
    const addItem = (item) => {
      setItems([...items, item]);  
    };
    return (
      <div>
        <h1>Item Manager</h1>
        <AddItem addItem={addItem} />
        <ItemList items={items} />
      </div>
    );
  }
  export default App;
  