export default function Home() {
  return (
    <main style={
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(160deg, #0f172a, #1e3a5f)",
      color: "#f8fafc",
      fontFamily: "system-ui, sans-serif",
      padding: "2rem",
    }>
      <div style={
        maxWidth: 480,
        textAlign: "center",
        background: "rgba(255,255,255,0.06)",
        borderRadius: 20,
        padding: "2.5rem",
        border: "1px solid rgba(34,211,238,0.3)",
      }>
        <h1 style={ fontSize: "2rem", marginBottom: "0.5rem" }>Focus Timer — Pomodoro Style</h1>
        <p style={ opacity: 0.85, lineHeight: 1.6 }>User idea: ## Source document (Test_project.docx)</p>
      </div>
    </main>
  );
}
