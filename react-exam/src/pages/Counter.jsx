import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0)
    const [value, setValue] = useState('')
    return (
        <>

            {/* Counter App */}
            <div>
                <p>Count: {count}</p>
                <button onClick={() => setCount(count + 1)}>Increment</button>
                <button onClick={() => setCount(count - 1)} disabled={count === 0 ? 'disabled' : ''}>Decrement</button>
                <button onClick={() => setCount(0)}>Reset</button>
            </div>

            {/* Character counter */}

            <br /><br />
            <div >
                <input type="text" placeholder="Enter text.." value={value} onChange={(e) => setValue(e.target.value)} />
                <p>Entered text: {value}</p>
            </div>
            <p>Entered text count: {value.length}</p>

            
        </>
    )
}