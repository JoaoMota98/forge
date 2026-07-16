import { AreaTreino } from './components/AreaTreino';
import { SidebarTreinador } from './components/SidebarTreinador';

function App() {
  return (
    <div className="flex min-h-screen">
      <SidebarTreinador />
      <AreaTreino />
      {/* O formulário central vai entrar aqui depois */}
      <main className="flex-1 p-8 flex items-center justify-center">
        <h1 className="text-xl font-bold text-muted">A área de edição do treino vai entrar aqui.</h1>
      </main>
    </div>
  );
}

export default App;