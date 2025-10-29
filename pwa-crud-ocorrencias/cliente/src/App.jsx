import React, { useEffect, useState } from 'react';
import { listar, criar, atualizar, remover } from './api';

export default function App() {
  const [ocorrencias, setOcorrencias] = useState([]);
  const [form, setForm] = useState({ titulo: '', descricao: '', tipo: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { load(); }, []);

  async function load() {
    const data = await listar();
    setOcorrencias(data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (editingId) {
      await atualizar(editingId, form);
      setEditingId(null);
    } else {
      await criar(form);
    }
    setForm({ titulo: '', descricao: '', tipo: '' });
    load();
  }

  async function handleDelete(id) {
    if (!confirm('Deseja excluir?')) return;
    await remover(id);
    load();
  }

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 20 }}>
      <h1>Ocorrências</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder='Título' value={form.titulo} onChange={e => setForm({...form, titulo:e.target.value})} required />
        <input placeholder='Tipo' value={form.tipo} onChange={e => setForm({...form, tipo:e.target.value})} />
        <textarea placeholder='Descrição' value={form.descricao} onChange={e => setForm({...form, descricao:e.target.value})}></textarea>
        <button type='submit'>{editingId ? 'Salvar' : 'Criar'}</button>
      </form>

      <ul>
        {ocorrencias.map(o => (
          <li key={o.id} style={{ border:'1px solid #ccc', margin:'8px 0', padding:'8px' }}>
            <strong>{o.titulo}</strong> ({o.tipo})<br/>
            <small>{o.descricao}</small><br/>
            <button onClick={() => {setEditingId(o.id); setForm(o)}}>Editar</button>
            <button onClick={() => handleDelete(o.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
