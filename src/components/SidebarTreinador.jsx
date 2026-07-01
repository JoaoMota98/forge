import { Dumbbell, Plus, Trash2} from "lucide-react";
import { useState } from "react"; // 1. Importamos o Hook

export function SidebarTreinador() {
  // 2. Criamos o Estado. O valor inicial é um Array de Objetos com os treinos que você já tinha desenhado.
  const [treinos, setTreinos] = useState([
    { id: 1, letra: 'A', titulo: 'Treino A', descricao: 'Peito & Tríceps', ativo: true },
    { id: 2, letra: 'B', titulo: 'Treino B', descricao: 'Costas & Bíceps', ativo: false }
  ]);

  // 3. Função que será disparada ao clicar no botão de adicionar
  function adicionarNovoTreino() {
    const novaLetra = String.fromCharCode(65 + treinos.length); // Gera a próxima letra do alfabeto (C, D, E...)
    
    const novoTreino = {
      id: Date.now(), // Gera um ID único baseado no tempo
      letra: novaLetra,
      titulo: `Treino ${novaLetra}`,
      descricao: 'Novo grupo muscular',
      ativo: false
    };

    // 4. A Regra de Ouro do React: Nunca modifique o array diretamente.
    // Usamos o setTreinos para criar um NOVO array. 
    // Os três pontos (...) copiam tudo que já existia, e colocamos o novoTreino no final.
    setTreinos([...treinos, novoTreino]);
  }

  function removerTreino(id) {
    // Filtra o array para remover o treino com o ID correspondente
    const treinosAtualizados = treinos.filter(treino => treino.id !== id);
    setTreinos(treinosAtualizados);
  }

  return (
    <aside className="w-64 bg-surface h-screen border-r border-border p-4 flex flex-col justify-between shrink-0">
      <div>
        {/* Cabeçalho */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center">
               <Dumbbell size={16} className="text-black"/>
            </div>
            <span className="font-bold text-lg tracking-wider">FORGE</span>
          </div>
          <span className="text-[10px] text-primary uppercase font-bold tracking-widest">Treinador</span>
        </div>

        {/* Informações do Aluno */}
        <div className="mb-8">
          <h3 className="text-xs text-muted font-semibold uppercase mb-2 tracking-wider">Rotina</h3>
          <p className="font-bold text-white">João Vitor</p>
          <p className="text-xs text-muted">Hipertrofia • 5 dias</p>
        </div>

        {/* Divisões de Treino */}
        <div>
          <h3 className="text-xs text-muted font-semibold uppercase mb-3 tracking-wider">Divisões</h3>
          <div className="space-y-2">
            
            {/* 5. A Mágica da Renderização: O loop .map() */}
            {/* O React vai rodar esse código uma vez para cada item dentro da variável 'treinos' */}
            {treinos.map((treino) => (
              <button 
                key={treino.id} 
                className={`w-full cursor-pointer text-left flex justify-between items-center gap-3 p-3 rounded-md transition-colors ${treino.ativo ? 'bg-border' : 'hover:bg-border/50'}`}
              >
                <div className={`w-8 h-8 flex items-center justify-center font-bold rounded ${treino.ativo ? 'bg-primary text-background' : 'bg-background border border-border text-muted'}`}>
                  {treino.letra}
                </div>
                
                <div className="justify-start flex-1 flex flex-col gap-1">
                  <p className={`font-bold text-sm ${treino.ativo ? 'text-white' : 'text-muted'}`}>{treino.titulo}</p>
                  <p className="text-xs text-muted">{treino.descricao}</p>
                </div>
                <div onClick={()=> removerTreino(treino.id)} className="cursor-pointer flex justify-end items-end hover:text-red-600 transition-all"><Trash2 size={16} /></div>
              </button>
            ))}

          </div>

          {/* Botão de Adicionar Treino */}
          <button 
            onClick={adicionarNovoTreino}
            className="mt-4 w-full py-2 cursor-pointer border border-dashed border-border rounded-md text-sm text-primary hover:bg-border/50 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={16} /> Adicionar
          </button>
        </div>
      </div>

      {/* Botão de Rodapé */}
      <button className="w-full py-3 px-4 border border-border rounded-md text-sm text-muted hover:text-white hover:bg-border transition-colors text-left mt-4">
        Ver execução do aluno →
      </button>
    </aside>
  );
}