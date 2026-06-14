import { useState } from "react";

export default function Profile() {
  const [theme, setTheme] = useState("light");
  return (
    <>
      <div
        style={{
          backgroundColor: theme === "light" ? "#faffb5" : "#505327",
          color: theme === "light" ? "#000" : "#fff",
          padding: "20px",
        }}
      >
        <h2 style={{ margin: "0" }}>Profile</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste tenetur
          dolores sunt velit labore. Facilis tenetur autem perferendis itaque
          ducimus dolor, eum dolore sapiente distinctio adipisci ut obcaecati
          debitis quaerat.
        </p>

        <div
          style={{
            backgroundColor: theme === "light" ? "#c9ed97" : "#38402d",
            padding: "10px",
            width: "300px",
          }}
        >
          <p>Name: Neethu Nair</p>
          <p>Course: Bsc</p>
          <p>Email: neethu@gmail.com</p>
        </div>

        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          style={{
            backgroundColor: theme === "light" ? "#3e6563" : "#82e6df",
            color: theme === "light" ? "#fff" : "#000",
            border: "none",
            marginTop: "10px",
            padding: "5px 10px",
          }}
        >
          Switch  to {theme === 'light' ? "Dark": "Light"} Theme
        </button>
      </div>
    </>
  );
}
