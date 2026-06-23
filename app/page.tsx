"use client"

import { TarefasItems } from "@/components/TarefasItems";
import { ListaItens } from "@/data/ListaItens";
import { ListaItensValue } from "@/types/ListaItensValue";
import { useState } from "react";
import { AddTarefa } from "@/components/AddTarefa";


const Page = () => {

  const [list, setList] = useState<ListaItensValue[]>(ListaItens)


  const deletaItem = (id: number) => {
    setList(list.filter((item) =>item.id !== id))
  }

  const addTarefa = (label: string) => {

    const texto = label.trim();

    if(!texto) return

    const novaTarefa = { 
      id: Date.now(),
      label,
      completed: false
    } 
      setList([...list, novaTarefa])
  }

  const toggleCompleted = (id: number) => {
    setList(
      list.map((item) => 
        item.id === id ? {...item, completed: !item.completed} : item
      )
    );
  }

 return (
  <div className="bg-slate-500 w-screen h-screen flex justify-center items-center">

    <div className=" bg-blue-500 w-[500px] min-h-[600px] flex flex-col items-center rounded-md">
      <h1 className="py-10 text-3xl text-black font-semibold font-serif">Todo-List</h1>

      <AddTarefa onAddTarefa={addTarefa} />

    <TarefasItems lista={list} deletaItem={deletaItem} toggleCompleted={toggleCompleted} />

    </div>
   
  </div>
 )
  

}


export default Page;

 