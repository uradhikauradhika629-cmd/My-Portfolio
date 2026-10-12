"use client";

import { useRouter } from "next/navigation";

export default function Home() {
const router = useRouter();

const buttons = [
{ name: "Home", path: "/" },
{ name: "Student Details", path: "/student-details" },
{ name: "Contact", path: "/contact" }
];

return (
<main
style={{
minHeight: "100vh",
backgroundColor: "#ffffff",
padding: "35px 20px",
fontFamily: "Arial, sans-serif"
}}
>
<h1
style={{
color: "#172554",
fontSize: "42px",
margin: "0"
}}
>
My Portfolio
</h1>

  <div
    style={{
      width: "min(500px, 90%)",
      minHeight: "180px",
      margin: "55px auto 40px",
      padding: "25px",
      backgroundColor: "#b9e3f5",
      border: "2px solid #3159a6",
      borderRadius: "12px",
      textAlign: "center",
      boxSizing: "border-box"
    }}
  >
    <h2 style={{ fontSize: "30px", color: "#111827" }}>
      Radhika
    </h2>

    <p style={{ fontSize: "20px", color: "#1f2937" }}>
      Sahyadri College of Engineering and Management
    </p>

    <p>Computer Science Engineering Student</p>
  </div>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      flexWrap: "wrap"
    }}
  >
    {buttons.map((item) => (
      <button
        key={item.name}
        onClick={() => router.push(item.path)}
        style={{
          width: "180px",
          padding: "22px 15px",
          backgroundColor: "#2454d6",
          color: "white",
          border: "none",
          borderRadius: "10px",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: "pointer"
        }}
      >
        {item.name}
      </button>
    ))}
  </div>
</main>

);
}
