import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} E-Shop. All rights reserved.</p>
        <p className="footer-note">Free shipping on orders over $100</p>
      </div>
    </footer>
  );
}
