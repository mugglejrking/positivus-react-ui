function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">Positivus</h1>

      <ul className="nav-links">
        <li>About</li>
        <li>Services</li>
        <li>Use Cases</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>

      <button className="quote-btn">Request a quote</button>
    </nav>
  );
}

export default Navbar;

