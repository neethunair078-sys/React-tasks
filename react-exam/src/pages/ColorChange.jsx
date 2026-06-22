import { useState } from "react"

export default function ColorChange() {
    const [color, setColor] = useState('green')
    return (
        <>
            <div style={{backgroundColor: color, width: '100px', height: '100px'}}></div>
            <button onClick={() => setColor('green')}>Green</button>
            <button onClick={() => setColor('red')}>Red</button>
            <button onClick={() => setColor('blue')}>Blue</button>

        </>
    )
}