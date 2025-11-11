import Navbar from "../components/Navbar.jsx";
import Card from "../components/Card.jsx";

function Dashboard() {
  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card title="Notificações Recentes">
            <p>Exibir notificações recentes aqui...</p>
          </Card>
          <Card title="Produtos">
            <p>Exibir produtos cadastrados...</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
