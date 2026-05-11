import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

interface Vaccine {
  id: string;
  name: string;
  date: string;
}

interface Pet {
  id: string;
  name: string;
  breed: string;
  gender: string;
  age: number;
  ownerName: string;
  vaccines: Vaccine[];
}

const Dashboard = () => {
  const [pets, setPets] = useState<Pet[]>([]);
  const { token } = useAuthStore();
  const [vaccineName, setVaccineName] = useState('');
  const [vaccineDate, setVaccineDate] = useState('');
  const [activePetId, setActivePetId] = useState<string | null>(null);

  const fetchPets = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/pets', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPets(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPets();
  }, [token]);

  const handleDeletePet = async (id: string) => {
    try {
      await axios.delete(`http://localhost:3001/api/pets/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchPets();
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddVaccine = async (petId: string) => {
    if (!vaccineName || !vaccineDate) return;
    try {
      await axios.post('http://localhost:3001/api/vaccines', {
        petId, name: vaccineName, date: vaccineDate
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setVaccineName('');
      setVaccineDate('');
      setActivePetId(null);
      fetchPets();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Mis Mascotas</h2>
        <Link to="/add-pet" className="btn">+ Nueva Mascota</Link>
      </div>

      {pets.length === 0 ? (
        <div className="card" style={{ textAlign: 'center' }}>
          <p>No tienes mascotas registradas.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {pets.map(pet => (
            <div key={pet.id} className="card">
              <h3>{pet.name}</h3>
              <p><strong>Raza:</strong> {pet.breed}</p>
              <p><strong>Género:</strong> {pet.gender}</p>
              <p><strong>Edad:</strong> {pet.age} años</p>
              <p><strong>Dueño:</strong> {pet.ownerName}</p>
              
              <hr style={{ margin: '1rem 0', borderColor: 'var(--bg-color)' }} />
              
              <h4>Vacunas</h4>
              {pet.vaccines.length === 0 ? (
                <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Sin vacunas registradas.</p>
              ) : (
                <ul style={{ paddingLeft: '1.2rem', marginBottom: '1rem' }}>
                  {pet.vaccines.map(v => (
                    <li key={v.id}>{v.name} - {new Date(v.date).toLocaleDateString()}</li>
                  ))}
                </ul>
              )}

              {activePetId === pet.id ? (
                <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--bg-color)', borderRadius: 'var(--border-radius)' }}>
                  <input 
                    type="text" 
                    placeholder="Nombre vacuna" 
                    className="input" 
                    style={{ marginBottom: '0.5rem' }}
                    value={vaccineName}
                    onChange={(e) => setVaccineName(e.target.value)}
                  />
                  <input 
                    type="date" 
                    className="input" 
                    value={vaccineDate}
                    onChange={(e) => setVaccineDate(e.target.value)}
                  />
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn" onClick={() => handleAddVaccine(pet.id)}>Guardar</button>
                    <button className="btn" style={{ background: '#6b7280' }} onClick={() => setActivePetId(null)}>Cancelar</button>
                  </div>
                </div>
              ) : (
                <button className="btn" style={{ width: '100%', marginBottom: '0.5rem' }} onClick={() => setActivePetId(pet.id)}>
                  + Añadir Vacuna
                </button>
              )}

              <button 
                className="btn" 
                style={{ width: '100%', background: '#ef4444', marginTop: '0.5rem' }}
                onClick={() => handleDeletePet(pet.id)}
              >
                Eliminar Mascota
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;