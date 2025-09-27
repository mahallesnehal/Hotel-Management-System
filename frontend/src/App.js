import React, { useEffect, useState } from 'react';
import { API } from './api';

function App() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({ number: '', type: '', price: 0, available: true });
  const [editing, setEditing] = useState(null);

  const fetchRooms = () => {
    API.get('/').then(r => r.json()).then(setRooms);
  };

  useEffect(() => { fetchRooms(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await API.put('/' + editing.id, form);
      setEditing(null);
    } else {
      await API.post('/', form);
    }
    setForm({ number: '', type: '', price: 0, available: true });
    fetchRooms();
  };

  const editRoom = (room) => {
    setEditing(room);
    setForm({ number: room.number, type: room.type, price: room.price, available: room.available });
  };

  const deleteRoom = async (id) => {
    await API.delete('/' + id);
    fetchRooms();
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1>Hotel Rooms</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input placeholder="Number" value={form.number} onChange={e=>setForm({...form, number: e.target.value})} required />
        <input placeholder="Type" value={form.type} onChange={e=>setForm({...form, type: e.target.value})} required />
        <input type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form, price: parseFloat(e.target.value)})} required />
        <label style={{ marginLeft: 10 }}>
          Available
          <input type="checkbox" checked={form.available} onChange={e=>setForm({...form, available: e.target.checked})} />
        </label>
        <button type="submit">{editing ? 'Update' : 'Add'}</button>
        {editing && <button type="button" onClick={()=>{setEditing(null); setForm({ number: '', type: '', price: 0, available: true })}}>Cancel</button>}
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr><th>ID</th><th>Number</th><th>Type</th><th>Price</th><th>Available</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {rooms.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.number}</td>
              <td>{r.type}</td>
              <td>{r.price}</td>
              <td>{String(r.available)}</td>
              <td>
                <button onClick={()=>editRoom(r)}>Edit</button>
                <button onClick={()=>deleteRoom(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
