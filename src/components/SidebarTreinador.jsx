import {Dumbbell} from "lucide-react";
export function SidebarTreinador() {
  return (
    <aside className="w-64 bg-surface h-screen border-r border-border p-4 flex flex-col justify-between shrink-0">
      <div>
        {/* Cabeçalho */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center">
               <Dumbbell size={16} className=" text-black"/>
            </div>
            <span className="font-bold text-lg tracking-wider">FORGE</span>
          </div>
          <span className="text-[10px] text-primary uppercase font-bold tracking-widest">Treinador</span>
        </div>

        {/* Informações do Aluno */}
        <div className="mb-8">
          <h3 className="text-xs text-muted font-semibold uppercase mb-2 tracking-wider">Rotina</h3>
          <p className="font-bold text-white">João Vitor</p>
          <p className="text-sm text-muted">Hipertrofia • 5 dias</p>
        </div>

        {/* Divisões de Treino */}
        <div>
          <h3 className="text-xs text-muted font-semibold uppercase mb-3 tracking-wider">Divisões</h3>
          <div className="space-y-2">
            
            {/* Aba Ativa (Treino A) */}
            <button className="w-full text-left flex items-center gap-3 p-3 bg-border rounded-md">
              <div className="w-8 h-8 bg-primary text-background flex items-center justify-center font-bold rounded">A</div>
              <div>
                <p className="font-bold text-sm text-white">Treino A</p>
                <p className="text-xs text-muted">Peito & Tríceps</p>
              </div>
            </button>

            {/* Aba Inativa (Treino B) */}
            <button className="w-full text-left flex items-center gap-3 p-3 hover:bg-border/50 rounded-md transition-colors">
              <div className="w-8 h-8 bg-background border border-border flex items-center justify-center font-bold rounded text-muted">B</div>
              <div>
                <p className="font-bold text-sm text-muted">Treino B</p>
                <p className="text-xs text-muted">Costas & Bíceps</p>
              </div>
            </button>

          </div>
        </div>
      </div>

      {/* Botão de Rodapé */}
      <button className="w-full py-3 px-4 border border-border rounded-md text-sm text-muted hover:text-white hover:bg-border transition-colors text-left mt-4">
        Ver execução do aluno →
      </button>
    </aside>
  );
}