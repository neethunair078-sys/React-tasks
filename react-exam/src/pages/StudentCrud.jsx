import { useState } from "react"

export default function StudentCrud() {
    const [student, setStudent] = useState('')
    const [students, setStudents] = useState([])

    const handleSubmit = () => {
        setStudents(prev => [...prev, student])
        setStudent('')
    }

    const handleDelete = (id) => {
        setStudents(students.filter((item, index) => index !== id))
    }

    return (
        <>
            <input type="text" placeholder="Enter student" value={student} onChange={((e) => setStudent(e.target.value) )} />

            <button onClick={handleSubmit}>Add student</button>


            {students.map((item, index) => (
                <p key={index}>{item} <button onClick={() => handleDelete(index)}>Remove</button></p>
            ))}
        </>
    )
}