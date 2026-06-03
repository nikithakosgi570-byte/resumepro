function TemplateSelector({
  template,
  setTemplate
}) {

  const templates = [
    {
      name: "Modern",
      icon: "🎨",
      color: "#7c3aed"
    },
    {
      name: "Creative",
      icon: "✨",
      color: "#ec4899"
    },
    {
      name: "Corporate",
      icon: "🏢",
      color: "#0ea5e9"
    },
    {
      name: "Executive",
      icon: "👔",
      color: "#14b8a6"
    },
    {
      name: "Minimal",
      icon: "📄",
      color: "#f59e0b"
    }
  ];

  return (
    <>
      <h2 style={{ marginTop: "30px" }}>
        Choose Resume Template
      </h2>

      <div className="template-grid">

        {templates.map((item) => (

          <div
            key={item.name}
            className="template-card"
            onClick={() => setTemplate(item.name)}
            style={{
              border:
                template === item.name
                  ? `3px solid ${item.color}`
                  : "1px solid rgba(255,255,255,0.1)"
            }}
          >

            <div
              style={{
                fontSize: "40px",
                marginBottom: "10px"
              }}
            >
              {item.icon}
            </div>

            <h3>{item.name}</h3>

            <p
              style={{
                fontSize: "12px",
                opacity: 0.8
              }}
            >
              Click to Apply
            </p>

          </div>

        ))}

      </div>
    </>
  );
}

export default TemplateSelector;