function About() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>About Us</h1>

      <p style={{ marginTop: "20px", maxWidth: "600px", margin: "auto" }}>
        Welcome to our website. We provide high quality products and services.
        Our goal is to build simple, clean, and user-friendly applications using
        React.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            border: "1px solid #333",
            padding: "20px",
            borderRadius: "8px",
            width: "200px",
          }}
        >
          <h3>Our Mission</h3>
          <p>Deliver quality products</p>
        </div>

        <div
          style={{
            border: "1px solid #333",
            padding: "20px",
            borderRadius: "8px",
            width: "200px",
          }}
        >
          <h3>Our Vision</h3>
          <p>Build modern applications</p>
        </div>
      </div>
    </div>
  );
}

export default About;