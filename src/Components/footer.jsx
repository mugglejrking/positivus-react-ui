function Footer() {
  return (
    <footer className="footer">
      <div>
        <h4>Positivus</h4>
        <p>Digital marketing solutions</p>
      </div>

      <div>
        <p>About</p>
        <p>Services</p>
        <p>Careers</p>
      </div>

      <div className="newsletter">
        <input placeholder="Email address" />
        <button>Subscribe</button>
      </div>
    </footer>
  );
}

export default Footer;
