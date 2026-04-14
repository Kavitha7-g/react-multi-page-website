function Contact() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Contact Us</h1>

      <p style={{ marginTop: "15px" }}>
        Feel free to reach out to us anytime
      </p>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "5px",
            border: "1px solid #333",
          }}
        />

        <input
          type="email"
          placeholder="Your Email"
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "5px",
            border: "1px solid #333",
          }}
        />

        <textarea
          placeholder="Your Message"
          rows="4"
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "5px",
            border: "1px solid #333",
          }}
        ></textarea>

        <button
          style={{
            padding: "10px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Send Message
        </button>
      </div>
    </div>
  );
}

export default Contact;