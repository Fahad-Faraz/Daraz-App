
export default function Footer() {
  return (
    <footer className="daraz-footer">
      <div className="footer-cols">
        <div className="col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press Releases</a></li>
          </ul>
        </div>
        <div className="col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Return Policy</a></li>
            <li><a href="#">Cancellation & Refund</a></li>
          </ul>
        </div>
        <div className="col">
          <h4>Explore</h4>
          <ul>
            <li><a href="#">Featured Brands</a></li>
            <li><a href="#">Daraz Blog</a></li>
            <li><a href="#">Daraz University</a></li>
          </ul>
        </div>
        <div className="col">
          <h4>Contact</h4>
          <p>Email: support@daraz.pk</p>
          <div className="social-icons">
            <a href="#" className="icon facebook">F</a>
            <a href="#" className="icon twitter">T</a>
            <a href="#" className="icon instagram">I</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Daraz. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
