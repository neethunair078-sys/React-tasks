import { useState } from "react"

export default function Attendance () {
    // const students = ['Neethu', 'Salith', 'Dinu', 'Krishanand', 'yaseen']
    const [students, setStudents] = useState([
        { name: "Neethu", present: false },
        { name: "Salith", present: false },
        { name: "Dinu", present: false },
        { name: "Krishanand", present: false },
        { name: "Yaseen", present: false }
    ]);
    
    const [active, setActive] = useState(false)

    const handleSubmit = (id) => {
        const updatedStudents = [...students];

        updatedStudents[id].present =
            !updatedStudents[id].present;

        setStudents(updatedStudents);
    };

    const presentCount = students.filter(
        (item) => item.present
    ).length;

    const absentCount = students.filter(
        (item) => !item.present
    ).length;




    return(
        <>


            <h3>Present: {presentCount}</h3>
            <h3>Absent: {absentCount}</h3>

            {students.map((item, index) => (
                <div key={index}>
                    {item.name}

                    <button
                        onClick={() => handleSubmit(index)}
                    >
                        {item.present
                            ? "Present"
                            : "Absent"}
                    </button>
                </div>
            ))}
        </>
    )
}