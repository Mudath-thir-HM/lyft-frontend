import "./App.css";
import Navbar from "./components/layout/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
