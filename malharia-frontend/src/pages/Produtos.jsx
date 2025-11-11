import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard.jsx";
import Notificacoes from "./Notificacoes.jsx";
import Produtos from "./Produtos.jsx"; // Certifique-se de que este App.jsx não está dentro src/pages/Produtos.jsx

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/notificacoes" element={<Notificacoes />} />
        <Route path="/produtos" element={<Produtos />} />
      </Routes>
    </Router>
  );
}

export default App;
