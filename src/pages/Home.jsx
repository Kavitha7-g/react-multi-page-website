function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Home Page</h1>

      {/* Carousel */}
      <div
        style={{
          height: "150px",
          background: "lightgray",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "30px",
          borderRadius: "8px",
        }}
      >
        <h2>Carousel Section</h2>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            style={{
              border: "1px solid #333",
              padding: "20px",
              borderRadius: "10px",
              width: "200px",
              textAlign: "center",
              transition: "0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h3>Product {item}</h3>
            <p>Description</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
