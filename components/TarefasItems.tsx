import { ListaItensValue } from "@/types/ListaItensValue"
import { TrashIcon } from "lucide-react";

type Props = {
    lista: ListaItensValue[];
    deletaItem: (id:number) => void
    toggleCompleted: (id:number) => void;
}

export const TarefasItems = ({lista, deletaItem, toggleCompleted}: Props) => {
    return (
        <ul className="space-y-4 flex flex-col w-3/4 pb-8 ">
            {lista.map((item, index) => (
                <li  className={`bg-white p-3 text-black flex items-center justify-between cursor-pointer rounded-md ${item.completed ? "line-through opacity-50" : ""}`}

                onClick={() => toggleCompleted(item.id)}
                key={item.id}>{item.label} 
                
                <button className="cursor-pointer" 
                onClick={(e) => {e.stopPropagation();  deletaItem(item.id)}}> <TrashIcon /></button> 
                </li>
                
            ))}
            
        </ul>
    ) 
}

