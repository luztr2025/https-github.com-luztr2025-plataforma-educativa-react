import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Videos from "./pages/Videos";
import About from "./pages/About";

function App() {
  return (
    <Router>
      <nav style={{ textAlign: "center", padding: "20px", background: "#eee" }}>
        <Link to="/" style={{ margin: "0 10px" }}>Inicio</Link>
        <Link to="/videos" style={{ margin: "0 10px" }}>Videos</Link>
        <Link to="/about" style={{ margin: "0 10px" }}>Acerca de</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
