import { useState } from 'react';
import './App.css';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [input, setInput] = useState("");

  function adicionarTarefa() {
    if (input) {
      setTarefas([...tarefas, input]);
      setInput("");
    }
  }

  function removerTarefa(index) {
    const novas = tarefas.filter((_, i) => i !== index);
    setTarefas(novas);
  }

  return (
    <div className="container">
      <h1>Minha Lista de Tarefas</h1>

      <div className="input-area">
        <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && adicionarTarefa()}
        placeholder="Digite uma tarefa..."
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      <ul>
        {tarefas.map((tarefa, index) => (
          <li key={index}>
            <span>{tarefa}</span>
            <button onClick={() => removerTarefa(index)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;