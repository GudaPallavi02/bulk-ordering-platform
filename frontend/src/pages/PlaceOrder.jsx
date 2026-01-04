import { useState } from "react";
import axios from "axios";

export default function PlaceOrder() {
  const [buyerName, setBuyerName] = useState("");
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [address, setAddress] = useState("");
  const [orderId, setOrderId] = useState(null);

  const submitOrder = () => {
    if (!buyerName || !productName || !quantity || !address) {
      alert("Please fill all fields");
      return;
    }

    axios
      .post("http://localhost:5000/orders", {
        buyer_name: buyerName,
        product_name: productName,
        quantity,
        address,
      })
      .then((res) => setOrderId(res.data.orderId))
      .catch((err) => console.error(err));
  };

  return (
    <div className="container">
      <h2>Place Bulk Order</h2>

      <input
        type="text"
        placeholder="Buyer Name"
        value={buyerName}
        onChange={(e) => setBuyerName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Product Name (e.g. Tomato)"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <textarea
        placeholder="Delivery Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button onClick={submitOrder}>Submit Order</button>

      {orderId && (
        <p>
          ✅ Order placed successfully! <br />
          <strong>Your Order ID:</strong> {orderId}
        </p>
      )}
    </div>
  );
}
