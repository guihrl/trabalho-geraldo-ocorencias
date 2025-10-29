const BASE = 'http://localhost:4000';

export async function listar() {
  const res = await fetch(`${BASE}/api/ocorrencias`);
  return res.json();
}

export async function criar(data) {
  const res = await fetch(`${BASE}/api/ocorrencias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function atualizar(id, data) {
  const res = await fetch(`${BASE}/api/ocorrencias/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function remover(id) {
  return fetch(`${BASE}/api/ocorrencias/${id}`, { method: 'DELETE' });
}
