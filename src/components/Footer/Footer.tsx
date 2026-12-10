import Link from "next/link";

export default function Footer() {
  return (
    <footer className="lumina-footer">
      <div className="container">
        <div className="row">

          <div className="col-md-4 mb-4">
            <h4 className="footer-logo">
              Lumina<span>.</span>
            </h4>

            <p className="footer-text">
              Your one-stop destination for quality products
              at the best prices.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h5 className="footer-heading">Quick Links</h5>

            <ul className="list-unstyled footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h5 className="footer-heading">Contact Us</h5>

            <p className="footer-text mb-1">
              Email: support@mystore.com
            </p>

            <p className="footer-text mb-1">
              Phone: +91 98765 43210
            </p>

            <p className="footer-text">
              Kerala, India
            </p>
          </div>

        </div>

        <hr className="footer-divider" />

        <div className="text-center footer-text">
          <p className="mb-0">
            © 2026 Lumina. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}