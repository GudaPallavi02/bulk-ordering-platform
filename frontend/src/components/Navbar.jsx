import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.link}>Products</Link>
      <Link to="/order" style={styles.link}>Place Order</Link>
      <Link to="/track" style={styles.link}>Track Order</Link>
      <Link to="/admin" style={styles.link}>Admin</Link>
    </nav>
  );
}

const styles = {
  nav: {
    padding: "15px",
    background: "#222",
    display: "flex",
    gap: "20px"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  }
};
