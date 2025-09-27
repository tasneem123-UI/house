import './App.css';
import Home from "./Home.jsx";
import Navbar from "./Navbar.jsx";
import Houses from "./Houses.jsx";
import A from './A.jsx';
import { housesData } from './Date.js';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <A />
      {/* نمرر البيانات كاملة كم props */}
      {/* <Houses housesData={housesData} /> */}
    </div>
  );
}

export default App;