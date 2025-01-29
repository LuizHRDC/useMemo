import { Routes, Route, Link } from "react-router-dom";
import Multiplicador from "./Multiplicador/Multiplicador";
import { Fatorial } from "./Fatorial/Fatorial";
import { FatorialDois } from "./FatorialDois/FatorialDois";
import ListaUsuarios from "./Lista/ListaUsuarios";

const App = () => {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Fatorial</Link>
          </li>
          <li>
            <Link to="/multiplicador">Multiplicador</Link>
          </li>
          <li>
            <Link to="/fatorial-dois">Fatorial Dois</Link>
          </li>
          <li>
            <Link to="/lista">Lista</Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Fatorial />} />
        <Route path="/multiplicador" element={<Multiplicador />} />
        <Route path="/fatorial-dois" element={<FatorialDois />} />
        <Route path="/lista" element={<ListaUsuarios />} />
      </Routes>
    </div>
  );
};

export default App;
