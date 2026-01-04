import { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {
  const [orders, setOrders] = useState([]);

  const loadOrders = () => {
    axios.get("http://localhost:5000/admin/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  };

  const markDelivered = (id) => {
    axios.put(`http://localhost:5000/admin/orders/${id}`)
      .then(() => loadOrders());
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div>
      <h2>Admin – Order Management</h2>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map(order => (
        <div key={order.id} style={{ borderBottom: "1px solid #ccc", marginBottom: "10px" }}>
          <p><strong>Buyer:</strong> {order.buyer_name}</p>
          <p><strong>Product:</strong> {order.product_name}</p>
          <p><strong>Quantity:</strong> {order.quantity}</p>
          <p><strong>Address:</strong> {order.address}</p>
          <p><strong>Status:</strong> {order.status}</p>

          {order.status === "Pending" && (
            <button onClick={() => markDelivered(order.id)}>
              Mark as Delivered
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
