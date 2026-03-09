import React, { useState } from 'react';
import Navigation from '../components/Navigation';

const seasonalDiseases = {
  summer: [
    { name: 'Heat Exhaustion', medicines: ['Oral rehydration solutions'], precautions: ['Stay hydrated', 'Avoid direct sunlight'] },
    { name: 'Food Poisoning', medicines: ['Antibiotics', 'ORS'], precautions: ['Proper food storage', 'Hand hygiene'] }
  ],
  winter: [
    { name: 'Common Cold', medicines: ['Antihistamines', 'Decongestants'], precautions: ['Keep warm', 'Boost immunity'] },
    { name: 'Flu', medicines: ['Antiviral medications'], precautions: ['Flu vaccination', 'Regular hand washing'] }
  ],
  monsoon: [
    { name: 'Dengue', medicines: ['Paracetamol'], precautions: ['Mosquito control', 'Clean surroundings'] },
    { name: 'Malaria', medicines: ['Antimalarial drugs'], precautions: ['Use mosquito nets', 'Remove stagnant water'] }
  ]
};

export default function Medical() {
  const [selectedSeason, setSelectedSeason] = useState('');

  return (
    <div className="min-h-[calc(100vh-80px)]">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Seasonal Health Guide</h2>
          
          <select
            className="input-field mb-6"
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(e.target.value)}
          >
            <option value="">Select a season</option>
            <option value="summer">Summer</option>
            <option value="winter">Winter</option>
            <option value="monsoon">Monsoon</option>
          </select>

          {selectedSeason && (
            <div className="space-y-6">
              {seasonalDiseases[selectedSeason as keyof typeof seasonalDiseases].map((disease, index) => (
                <div key={index} className="p-4 bg-white rounded-lg shadow">
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">{disease.name}</h3>
                  
                  <div className="space-y-2">
                    <div>
                      <h4 className="font-medium text-gray-700">Recommended Medicines:</h4>
                      <ul className="list-disc list-inside text-gray-600">
                        {disease.medicines.map((medicine, idx) => (
                          <li key={idx}>{medicine}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-700">Precautions:</h4>
                      <ul className="list-disc list-inside text-gray-600">
                        {disease.precautions.map((precaution, idx) => (
                          <li key={idx}>{precaution}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}