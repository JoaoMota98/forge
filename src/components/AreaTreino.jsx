import { Copy, CopyPlus, Save } from 'lucide-react';

export function AreaTreino() {
  return (
    <header>
        <p className='text-primary text-[10px] font-semibold tracking-widest'>DIVISÃO A</p>
        <div>
            <input type="text" placeholder="Nome do treino" className="w-full min-w-0 rounded-md bg-transparent px-1 -mx-1 text-xl font-black tracking-tight outline-none ring-1 ring-transparent transition focus:bg-card focus:ring-primary sm:w-auto sm:text-2xl lg:text-3xl"/> 
            <span className='px-1 -mx-1 text-xl font-black tracking-tight outline-none'></span> 
            <input type="text" />
        </div>
    </header>
  );
}

<input placeholder="Nome do treino" aria-label="Nome da divisão" class="w-full min-w-0 rounded-md bg-transparent px-1 -mx-1 text-xl font-black tracking-tight outline-none ring-1 ring-transparent transition focus:bg-card focus:ring-primary sm:w-auto sm:text-2xl lg:text-3xl" value="Treino A"></input>