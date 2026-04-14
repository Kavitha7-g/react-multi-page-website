import { useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [input, setInput] = useState("");

  return (
    <div>
      <h1>Products Page</h1>

      <input
        type="text"
        placeholder="Enter product"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        onClick={() => {
          if (input === "") return;
          setProducts([...products, input]);
          setInput("");
        }}
      >
        Add
      </button>

      <ul>
        {products.map((item, index) => (
          <li key={index}>
            {item}
            <button
              onClick={() => {
                const newList = products.filter((_, i) => i !== index);
                setProducts(newList);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;