import { useState } from "react"
import { useEffect } from "react"

export default function FetchApi() {
    const [data, setData] = useState([])
    useEffect(() => {
        const getData = async () => {
            const user = await fetch('https://jsonplaceholder.typicode.com/users')
                          .then(response => response.json())

                setData(user)
        }
    getData()
        
    }, [])

    if(!data) {
        return <p>Loading....</p>
    }
    return (
        <>
            {data.map(item => (
                <div>
                    <p>Name: {item.name}</p>
                    <p>Email: {item.email}</p>
                    <hr />
                </div>

                
            ))}
        </>
    )
}