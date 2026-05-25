import { useState } from "react";
import "./App.css";

function App() {

  // Counter State
  const [count, setCount] = useState(0);

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Name: ${name} | Email: ${email}`
    );
  };

  return (

    <div className="app">

      <h1>React Demo Assignment</h1>

      {/* Counter Section */}

      <div className="counter-box">

        <h2>Counter: {count}</h2>

        <button
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>

        <button
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </button>

      </div>

      {/* Form Section */}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <button type="submit">
          Submit
        </button>

      </form>

    </div>
  );
}

export default App;