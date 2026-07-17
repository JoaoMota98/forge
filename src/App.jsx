import { AreaTreino } from './components/AreaTreino';
import { SidebarTreinador } from './components/SidebarTreinador';

function App() {
  return (
    <div className="flex min-h-screen">
      <SidebarTreinador />
      <AreaTreino />
      {/* O formulário central vai entrar aqui depois */}
    </div>
  );
}

export default App;