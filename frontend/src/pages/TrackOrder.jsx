import { useState } from "react";
import axios from "axios";

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  const trackOrder = () => {
    if (!orderId) {
      alert("Enter Order ID");
      return;
    }

    axios.get(`http://localhost:5000/orders/${orderId}`)
      .then(res => {
        if (!res.data) {
          setError("Order not found");
          setOrder(null);
        } else {
          setOrder(res.data);
          setError("");
        }
      })
      .catch(() => setError("Error fetching order"));
  };

  return (
    <div>
      <h2>Track Order</h2>

      <input
        placeholder="Enter Order ID"
        value={orderId}
        onChange={e => setOrderId(e.target.value)}
      />
      <button onClick={trackOrder}>Check Status</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {order && (
        <div>
          <p><strong>Product:</strong> {order.product_name}</p>
          <p><strong>Quantity:</strong> {order.quantity}</p>
          <p><strong>Status:</strong> {order.status}</p>
        </div>
      )}
    </div>
  );
}
