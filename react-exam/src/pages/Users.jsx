import { useState } from "react"

export default function Users() {

    const [users, setUsers] = useState([
        {id: 1, name: 'Neethu', email: 'neethu@gmail.com', course: 'Bsc'},
        {id: 2, name: 'Salith', email: 'salith@gmail.com', course: 'Msc'},
        {id: 3, name: 'Yaseen', email: 'yaseen@gmail.com', course: 'Bsc'},
        {id: 4, name: 'Krishanand', email: 'krishanand@gmail.com', course: 'Msc'},
        {id: 5, name: 'Dinu', email: 'dinu@gmail.com', course: 'Bsc'}
    ])
    return (
        <>
            {users.map(item => (
                <div key={item.id} style={{border: '1px solid #333', padding: '10px', width: '200px'}}>
                    <p>Name: {item.name}</p>
                    <p>Course: {item.course}</p>
                    <p>Email: {item.email}</p>
                </div>
            ))}
        </>
    )
}