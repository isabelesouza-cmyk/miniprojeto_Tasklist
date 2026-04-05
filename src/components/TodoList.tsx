'use client'
import { useState } from 'react'
import TodoForm from './TodoForm'
import TodoItem from './TodoItem'

export default function TodoList() {
  const [tarefas, setTarefas] = useState([])

  function adicionarTarefa(texto) {
    const novaLista = [...tarefas, { texto: texto, concluida: false }]
    setTarefas(novaLista)
  }

  function concluirTarefa(index) {
    const novaLista = [...tarefas]

    if (novaLista[index].concluida === false) {
      novaLista[index].concluida = true
    } else {
      novaLista[index].concluida = false
    }

    setTarefas(novaLista)
  }

  function removerTarefa(index) {
    const novaLista = []

    for (let i = 0; i < tarefas.length; i++) {
      if (i !== index) {
        novaLista.push(tarefas[i])
      }
    }

    setTarefas(novaLista)
  }

  return (
    <div>
      <h1>Minha lista</h1>

      <TodoForm onAdicionar={adicionarTarefa} />

      <ul>
        {tarefas.map((tarefa, index) => (
          <TodoItem
            key={index}
            tarefa={tarefa}
            onToggle={() => concluirTarefa(index)}
            onRemover={() => removerTarefa(index)}
          />
        ))}
      </ul>
    </div>
  )
}