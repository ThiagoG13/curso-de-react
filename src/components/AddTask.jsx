import { Input } from "postcss";
import { useState } from "react";

function AddTask({ onAddTaskClick }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      <Input
        type="text"
        placeholder="Digite o titulo da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Input
        type="text"
        placeholder="Digite a descrição da tarefa"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button
        onClick={() => {
          //VERIFICAR SE O TITULO E A DESCRIÇÃO ESTÃO PREENCHIDOS
          if (!title.trim() || !description.trim()) {
            alert("Por favor, preencha o título e a descrição da tarefa.");
            return;
          }
          onAddTaskClick(title, description);
          setTitle("");
          setDescription("");
        }}
        className="bg-slate-500 text-white px-4 py-2 rounded-md w-full font-medium"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;
