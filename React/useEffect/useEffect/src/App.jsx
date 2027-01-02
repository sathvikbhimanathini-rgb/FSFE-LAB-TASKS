
import React, { useState, useEffect } from 'react';

function App() {

    // Declare state variable
    const [count, setCount] = useState(0);

    // useEffect Hook
    useEffect(() => {
        document.title = `Count: ${count}`;

        console.log("Counter value updated:", count);

    }, [count]);

    // Increase function
    function increase() {
        setCount(count + 1);
    }

    // Decrease function
    function decrease() {
        setCount(count - 1);
    }

    // Reset function
    function reset() {
        setCount(0);
    }

    return (
        <div className="container">

            <h1>React useEffect Example</h1>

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
