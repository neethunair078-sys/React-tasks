import { useState } from "react"

export default function Students() {
    const [name, setName] = useState('')
    const [course, setCourse] = useState('')
    const [students, setStudents] = useState([])

    const handleSubmit = () => {
        setStudents((prev) => [...prev, {name, course}])
        setName('')
        setCourse('')
    }
    return(
        <>
            <div>
                <input type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="text" placeholder="Enter course" value={course} onChange={(e) => setCourse(e.target.value)} />
                <button onClick={handleSubmit}>Create profile</button>
            </div>


            <div>
                {students.map((item, index) => (
                    <div style={{border: "1px solid green", padding: "10px", margin: '5px'}}>
                        <p>Name: {item.name}</p>
                        <p>Course: {item.course}</p>
                    </div>
                ))}
            </div>
        </>
    )
}