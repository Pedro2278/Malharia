import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import api from "../services/api.js";

function Notificacoes() {
  const [notificacoes, setNotificacoes] = useState([]);

  useEffect(() => {
    api.get("/notificacoes")
      .then(res => setNotificacoes(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Notificações</h1>
        <ul className="space-y-2">
          {notificacoes.map(n => (
            <li key={n.id} className="bg-white shadow p-3 rounded">
              {n.paciente} - {n.bairro}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Notificacoes;
