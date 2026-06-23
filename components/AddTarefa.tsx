import { useState } from "react";

type Props = {
    onAddTarefa:(label:string) => void;
}

export const AddTarefa = ({onAddTarefa}: Props) => {

    const [addTarefa, setAddtarefa] = useState('')

    const handlAdd = () => {
        onAddTarefa(addTarefa)

        setAddtarefa('')
    }

    return (
        <div className="flex text-black items-center gap-2 w-3/4 mb-3">
            <input type="text" 
            placeholder="Digite sua tarefa"
            value={addTarefa} 
            onChange={e => setAddtarefa(e.target.value) }
            className="rounded-md p-3 flex-1 bg-white placeholder:to-black  "
            onKeyDown={(e) => {
                if(e.key === 'Enter'){
                    handlAdd()
                }
            }}
            />
            <button className="bg-slate-400 font-semibold p-3 rounded-md  cursor-pointer hover:bg-slate-600 "
            onClick={handlAdd}>Adicionar</button>
        </div>
    )
}

