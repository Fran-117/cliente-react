import { useState } from 'react';

function App() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [numero, setNumero] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch('http://localhost:4000/api/usuarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, numero })
    })
      .then(res => {
        if (!res.ok) {
          return res.json().then(err => { throw new Error(err.mensaje); });
        }
        return res.json();
      })
      .then(data => {
        setMensaje(data.mensaje);
        setNombre('');
        setEmail('');
        setNumero('');
      })
      .catch(err => {
        console.error(' Error al guardar cliente:', err.message);
        setMensaje(err.message || ' Error al guardar cliente');
      });
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Registrar cliente</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre</label>
          <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        </div>

        <div>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div>
          <label>Numero</label>
          <input type="text" value={numero} onChange={(e) => setNumero(e.target.value)} required />
        </div>

        <button type="submit">Guardar cliente</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}

export default App;
