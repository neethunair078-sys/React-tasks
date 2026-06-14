import { useNavigate } from "react-router-dom"

export default function Home() {
    const navigate = useNavigate()
    return (
        <>
            <h1>Home</h1>

            <button style={{backgroundColor: "#587cd1", border: "1px solid #587cd1", color: "#fff", borderRadius: "6px", padding: "5px 10px", cursor: "pointer"}} onClick={() => navigate("/products")}>View products</button>
        </>
    )
}