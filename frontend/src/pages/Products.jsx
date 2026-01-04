import { useState, useEffect } from "react";
import axios from "axios";

export default function PlaceOrder() {
  const [products, setProducts] = useState([]);
  const [buyerName, setBuyerName] = useState("");
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [address, setAddress] = useState("");
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const submitOrder = () => {
    if (!buyerName || !productName || !quantity || !address) {
      alert("Please fill all fields");
      return;
    }

    axios.post("http://localhost:5000/orders", {
      buyer_name: buyerName,
      product_name: productName,
      quantity,
      address
    })
    .then(res => setOrderId(res.data.orderId))
    .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <h2>Place Bulk Order</h2>

      <input
        placeholder="Buyer Name"
        value={buyerName}
        onChange={e => setBuyerName(e.target.value)}
      />

      <select
        value={productName}
        onChange={e => setProductName(e.target.value)}
      >
        <option value="">Select Product</option>
        {products.map(p => (
          <option key={p.id} value={p.name}>
            {p.name} - ₹{p.price}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={e => setQuantity(e.target.value)}
      />

      <textarea
        placeholder="Delivery Address"
        value={address}
        onChange={e => setAddress(e.target.value)}
      />

      <button onClick={submitOrder}>Submit Order</button>

      {orderId && (
        <p style={{ color: "green" }}>
          ✅ Order placed successfully!  
          <br />
          Order ID: <b>{orderId}</b>
        </p>
      )}
    </div>
  );
}
