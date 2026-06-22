import { useState } from "react"

export default function Theme() {
    const [theme, setTheme] = useState('green')
    return (
        <>
            <div style={{backgroundColor: theme === 'green' ? 'green' : 'red', width: '300px', height: '300px', color: theme === 'green'? 'black': 'white' }}>
                <p>Hellow World!!</p>
            </div>

            <button onClick={() => setTheme(theme === 'green'? 'red' : 'green')}>Switch theme</button>
        </>
    )
}