import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const PetForm = () => {
  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [error, setError] = useState('');
  const { token } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(
        'http://localhost:3001/api/pets',
        { name, breed, gender, age: Number(age), ownerName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate('/');
    } catch (err: any) {
      setError('Error al registrar mascota');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <div className="card">
        <h2>Registrar Nueva Mascota</h2>
        {error && <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</p>}
        <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">Nombre de la Mascota</label>
            <input type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Raza</label>
              <input type="text" className="input" value={breed} onChange={(e) => setBreed(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Género</label>
              <select className="input" value={gender} onChange={(e) => setGender(e.target.value)} required>
                <option value="">Seleccione...</option>
                <option value="Macho">Macho</option>
                <option value="Hembra">Hembra</option>
                <option value="Desconocido">Desconocido</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Edad (años)</label>
              <input type="number" min="0" className="input" value={age} onChange={(e) => setAge(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Nombre del Dueño</label>
              <input type="text" className="input" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} required />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" className="btn" style={{ flex: 1 }}>Guardar Mascota</button>
            <button type="button" className="btn" style={{ flex: 1, background: '#6b7280' }} onClick={() => navigate('/')}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PetForm;