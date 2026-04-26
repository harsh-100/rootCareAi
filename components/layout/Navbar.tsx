import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-inner">
        <Link href="/" className="navbar-logo" id="navbar-logo">
          <span className="navbar-logo-icon" aria-hidden="true">🌿</span>
          <span className="navbar-logo-text">
            Root<span>Care</span>
          </span>
        </Link>

        <div className="navbar-nav">
          <Link href="/" className="navbar-link" id="nav-home">
            Home
          </Link>
          <Link href="/history" className="navbar-link" id="nav-history">
            History
          </Link>
        </div>
      </div>
    </nav>
  );
}
