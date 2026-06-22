import { useEffect } from "react"
import { useState } from "react"
import axios from 'axios'

export default function AxiosApi() {
    const [data, setData] = useState([])
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users').then(respose => setData(respose.data))
    },[])
    return (
        <>
            <h2>Axios</h2>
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