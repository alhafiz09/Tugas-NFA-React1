import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Team from "./pages/Team";
import Books from "./pages/Books";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <>
        <div className="container">
          {/* Header */}
          <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
            <i className="fa-solid fa-book-tanakh" style={{ color: "#B197FC" }}></i>
            <span className="ms-2 fs-4">Bookstore</span>
            <a
              href="/"
              className="d-flex align-items-center col-md-3 mb-2 mb-md-0 text-dark text-decoration-none"
            >
              <svg
                className="bi me-2"
                width="40"
                height="32"
                role="img"
                aria-label="Bootstrap"
              >
                <use xlinkHref="#bootstrap" />
              </svg>
            </a>

            <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
              <li className="nav-item">
                <Link to="/" className="nav-link px-2 text-body-secondary">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/team" className="nav-link px-2 text-body-secondary">
                  Team
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/books" className="nav-link px-2 text-body-secondary">
                  Books
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className="nav-link px-2 text-body-secondary">
                  Contact
                </Link>
              </li>
            </ul>

            <div className="col-md-3 text-end">
              <button type="button" className="btn btn-outline-primary me-2">
                Login
              </button>
              <button type="button" className="btn btn-primary">
                Register
              </button>
            </div>
          </header>

          {/* Routing Area */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/team" element={<Team />} />
            <Route path="/books" element={<Books />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          {/* Footer */}
          <div className="container">
            <footer className="py-3 my-4">
              <ul className="nav justify-content-center border-bottom pb-3 mb-3">
                <li className="nav-item">
                  <a href="#" className="nav-link px-2 text-body-secondary">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link px-2 text-body-secondary">
                    Features
                  </a>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link px-2 text-body-secondary">
                    Pricing
                  </a>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link px-2 text-body-secondary">
                    FAQs
                  </a>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link px-2 text-body-secondary">
                    About
                  </a>
                </li>
              </ul>
              <p className="text-center text-body-secondary">
                &copy; 2024 Company, By Create Hafiz
              </p>
            </footer>
          </div>
        </div>
      </>
    </Router>
  );
}

export default App;
