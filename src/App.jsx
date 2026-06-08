function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 150000,
      image: "/images/laptop.png",
    },
    {
      id: 2,
      name: "OPPO Reno10 Pro+ 5G",
      price: 150000,
      image: "/images/Mobile.png",
    },
    {
      id: 3,
      name: "KVIDIO Bluetooth Headphones Over Ear",
      price: 25000,
      image: "/images/headphone.png",
    },
    {
      id: 4,
      name: "Noise Twist Go Round dial Smartwatch",
      price: 15000,
      image: "/images/watch.jpg",
    },
    {
      id: 5,
      name: "Canon Camera",
      price: 15000,
      image: "/images/camera.jpg",
    },
    {
      id: 6,
      name: "Speaker",
      price: 2500,
      image: "/images/speaker.jfif",
    },
    {
      id: 7,
      name: "Power Bank",
      price: 1500,
      image: "/images/powerbank.jpg",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>E-Commerce Store</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              width: "250px",
              textAlign: "center",
              boxShadow: "0px 2px 5px rgba(0,0,0,0.2)",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "200px",
                height: "200px",
                objectFit: "cover",
              }}
            />

            <h2>{product.name}</h2>

            <p>₹{product.price}</p>

            <button
              style={{
                padding: "10px 15px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;