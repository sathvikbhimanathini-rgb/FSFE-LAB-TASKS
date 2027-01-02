
import React, { useState } from 'react';

function App() {

    // Initialize state variable
    const [count, setCount] = useState(0);

    // Increase count
    function increase() {
        setCount(count + 1);
    }

    // Decrease count
    function decrease() {
        setCount(count - 1);
    }

    // Reset count
    function reset() {
        setCount(0);
    }

    return (
        <div className="container">

            <h1>React Counter Application</h1>

            <h2>Count: {count}</h2>

            <button onClick={increase}>
                Increase
            </button>

            <button onClick={decrease}>
                Decrease
            </button>

            <button onClick={reset}>
                Reset
            </button>

        </div>
    );
}

export default App;
