import { useEffect, useState } from "react";


function ProductCard({ item }) {
  return (
    <div className="card">
      <div className="imgWrap">
        <img src={item.image} alt={item.title} />
      </div>

      <h4 className="title">{item.title.slice(0, 45)}...</h4>
      <p className="price">₹ {item.price}</p>

      <button className="btn">Add to Cart</button>
    </div>
  );
}


export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFiltered(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let temp = [...products];

    if (search) {
      temp = temp.filter((i) =>
        i.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    temp = temp.filter((i) => i.price <= maxPrice);

    if (category !== "all") {
      temp = temp.filter((i) => i.category === category);
    }

    setFiltered(temp);
  }, [search, maxPrice, category, products]);

  if (loading) {
    return (
      <div className="loader">
        <h2>Loading products...</h2>
        <p>Please wait</p>
      </div>
    );
  }

  return (
    <div className="page">
      {/* Sidebar */}
      <aside className="sidebar">
        <h3>Filters</h3>

        <input
          placeholder="Search product"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <label>Max Price: ₹{maxPrice}</label>
        <input
          type="range"
          min="0"
          max="1000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="men's clothing">Men</option>
          <option value="women's clothing">Women</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelery</option>
        </select>
      </aside>

      {/* Products */}
      <main className="container">
        {filtered.length === 0 && (
          <h3 className="noData">No products found</h3>
        )}
        {filtered.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </main>

      {/* Styles */}
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Poppins", sans-serif;
        }

        body {
          margin: 0;
          background: linear-gradient(135deg,#eef2ff,#fdf2f8);
        }

        .page {
          display: grid;
          grid-template-columns: 260px 1fr;
          min-height: 100vh;
        }

        /* Sidebar */
        .sidebar {
          padding: 22px;
          background: white;
          border-right: 1px solid #e5e7eb;
        }

        .sidebar h3 {
          margin-bottom: 18px;
          color: #111827;
        }

        .sidebar input,
        .sidebar select {
          width: 100%;
          padding: 10px;
          margin-bottom: 16px;
          border-radius: 8px;
          border: 1px solid #d1d5db;
          outline: none;
        }

        .sidebar label {
          font-size: 14px;
          color: #374151;
        }

        /* Products */
        .container {
          padding: 24px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
        }

        /* Card */
        .card {
          background: rgba(255,255,255,0.95);
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 14px 30px rgba(0,0,0,0.12);
          transition: 0.35s ease;
          cursor: pointer;
        }

        .card:hover {
          transform: translateY(-10px);
          box-shadow: 0 30px 60px rgba(0,0,0,0.18);
        }

        .imgWrap {
          height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg,#e0e7ff,#fdf2f8);
        }

        .imgWrap img {
          max-height: 180px;
          max-width: 90%;
          object-fit: contain;
          transition: 0.4s ease;
        }

        .card:hover img {
          transform: scale(1.12);
        }

        .title {
          font-size: 15px;
          padding: 12px;
          color: #111827;
          min-height: 48px;
        }

        .price {
          font-weight: 700;
          color: #2563eb;
          padding: 0 12px;
        }

        .btn {
          margin: 14px;
          padding: 12px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg,#2563eb,#1e40af);
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        .btn:hover {
          background: linear-gradient(135deg,#1e40af,#1e3a8a);
        }

        .loader,
        .noData {
          grid-column: 1 / -1;
          text-align: center;
          margin-top: 80px;
          color: #6b7280;
        }

        @media (max-width: 768px) {
          .page {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
