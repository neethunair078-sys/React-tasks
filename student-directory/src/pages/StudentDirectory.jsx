import { useState } from "react"
import '../css/student_directory.css'
import { FaSearch } from "react-icons/fa";

export default function StudentDirectory() {
    const [name, setName] = useState('')
    const [course, setCourse] = useState('')
    const [student, setStudent] = useState([])
    const [error, setError] = useState(false)
    const [search, setSearch] = useState('')

    const handleSubmit = (e) => {

        if(name.trim().length === 0 || course.trim().length === 0) {
            setError(true)
            return
        }

        setStudent((prev) => [...prev, {name, course} ])
        setName("")
        setCourse("")
        setError(false)
    }


    const handleDelete = (id) => {
        setStudent(student.filter((item, index) => id != index))
    }

    const handleSearch = (e) => {
        setSearch(e.target.value)
    }

    const filteredStudents = student.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))

    return (
        <>
            <h2>Student registration form</h2>
            <div className="students-register-form">
                <input type="text" placeholder="Enter name" name="name" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="text" placeholder="Enter course" name="course" value={course} onChange={(e) => setCourse(e.target.value)} />
                <button className="students-register-button" onClick={handleSubmit}>Add student</button>

                {error && <p style={{color: 'red'}}>All field are required</p>}
            </div>

            <div className="students-list-container">
                <div className="search-container">
                    <FaSearch className="search-icon" />
                    <input className="search-input" type="search" placeholder="search student name" value={search} onChange={handleSearch}/> 
                </div>
                {filteredStudents.map((item, index) => (
                    <div className="student-list" key={index}>
                        <p>
                            Name: {item.name} <br />
                            Course: {item.course} <br />
                            <button className="student-delete-button" onClick={() => handleDelete(index)}>Delete</button>
                        </p>
                    </div>
                ))}
            </div>
        </>
    )
}