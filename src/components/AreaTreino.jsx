import { Copy, CopyPlus, Save } from 'lucide-react';

export function AreaTreino() {
  return (
    <header>
        <p className='text-primary text-[10px] font-semibold tracking-widest'>DIVISÃO A</p>
        <div>
            <input type="text" placeholder="Nome do treino" className="field-sizing-content w-full min-w-0 rounded-md bg-transparent px-1 -mx-1 text-xl font-black tracking-tight outline-none ring-1 ring-transparent transition focus:bg-card focus:ring-primary sm:w-auto sm:text-2xl lg:text-3xl"/> 
            <span className='px-1 -mx-1 text-xl font-black tracking-tight outline-none'>  —  </span> 
            <input type="text" placeholder="Grupo muscular" className="field-sizing-content w-full min-w-0 rounded-md bg-transparent px-1 -mx-1 text-xl font-black tracking-tight outline-none ring-1 ring-transparent transition focus:bg-card focus:ring-primary sm:w-auto sm:text-2xl lg:text-3xl"/>
        </div>
        <p class="mt-1 hidden text-xs text-muted-foreground sm:block">Toque no título ou subtítulo para editar · <kbd class="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground">Enter</kbd> nova linha · <kbd class="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground">Tab</kbd> próxima coluna</p>
    </header>
  );
}

<input placeholder="Nome do treino" aria-label="Nome da divisão" class="w-full min-w-0 rounded-md bg-transparent px-1 -mx-1 text-xl font-black tracking-tight outline-none ring-1 ring-transparent transition focus:bg-card focus:ring-primary sm:w-auto sm:text-2xl lg:text-3xl" value="Treino A"></input>