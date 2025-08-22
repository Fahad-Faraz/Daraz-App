import Header from "./pages/Header";
import Footer from "./pages/Footer";
import Home from "./pages/Home";
import Product from "./pages/Product";
import "./App.css"

export default function App() {
  return (
    <div>
      <Header />
      <h1 style={{ textAlign: "center", marginTop: "20px",color:"orange" }}>
        Daraz Style Products
      </h1>
      <Home />
      <Product />
      <Footer />
    </div>
  );
}

