'use client'
import { useState } from 'react'

export default function TodoForm({ onAdicionar }) {
  const [texto, setTexto] = useState('')

  function adicionar() {
    if (texto === '') return

    onAdicionar(texto)
    setTexto('')
  }

  return (
    <div>
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button onClick={adicionar}>
        Adicionar
      </button>
    </div>
  )
}