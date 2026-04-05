'use client'

export default function TodoItem({ tarefa, onToggle, onRemover }) {
  return (
    <li>
      <span
        onClick={onToggle}
        style={{
          textDecoration: tarefa.concluida ? 'line-through' : 'none',
          cursor: 'pointer'
        }}
      >
        {tarefa.texto}
      </span>

      <button onClick={onRemover}>
        X
      </button>
    </li>
  )
}