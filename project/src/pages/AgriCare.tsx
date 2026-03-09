import React, { useState } from 'react';
import Navigation from '../components/Navigation';

const seasonalCrops = {
  summer: [
    { name: 'Watermelon', conditions: ['High temperature', 'Well-drained soil'] },
    { name: 'Cucumber', conditions: ['Regular watering', 'Full sunlight'] },
    { name: 'Tomatoes', conditions: ['Warm soil', 'Support structures'] },
    { name: 'Muskmelon', conditions: ['Sandy loam soil', 'Regular irrigation'] },
    { name: 'Okra', conditions: ['Warm weather', 'Well-drained soil'] }
  ],
  winter: [
    { name: 'Wheat', conditions: ['Cool temperature', 'Moderate irrigation'] },
    { name: 'Peas', conditions: ['Cool weather', 'Moist soil'] },
    { name: 'Carrots', conditions: ['Well-drained soil', 'Cool climate'] },
    { name: 'Spinach', conditions: ['Cool temperatures', 'Rich soil'] },
    { name: 'Cauliflower', conditions: ['Cool weather', 'Regular watering'] }
  ],
  monsoon: [
    { name: 'Rice', conditions: ['Heavy rainfall', 'Waterlogged conditions'] },
    { name: 'Corn', conditions: ['Warm temperature', 'High humidity'] },
    { name: 'Soybeans', conditions: ['Moderate rainfall', 'Well-drained soil'] },
    { name: 'Green Gram', conditions: ['Moderate rainfall', 'Light soil'] },
    { name: 'Black Gram', conditions: ['Humid climate', 'Well-drained soil'] }
  ]
};

const allCrops = [
  ...seasonalCrops.summer.map(crop => ({ ...crop, season: 'summer' })),
  ...seasonalCrops.winter.map(crop => ({ ...crop, season: 'winter' })),
  ...seasonalCrops.monsoon.map(crop => ({ ...crop, season: 'monsoon' }))
];

export default function AgriCare() {
  const [selectedSeason, setSelectedSeason] = useState('');
  const [searchCrop, setSearchCrop] = useState('');
  const [searchResult, setSearchResult] = useState<{
    found: boolean;
    crop?: typeof allCrops[0];
    message: string;
  } | null>(null);

  const handleCropSearch = () => {
    if (!selectedSeason || !searchCrop) {
      setSearchResult(null);
      return;
    }

    const crop = allCrops.find(
      c => c.name.toLowerCase() === searchCrop.toLowerCase()
    );

    if (!crop) {
      setSearchResult({
        found: false,
        message: 'Crop not found in our database.'
      });
      return;
    }

    const isSuitableForSeason = crop.season === selectedSeason;
    setSearchResult({
      found: true,
      crop,
      message: isSuitableForSeason
        ? `${crop.name} is suitable for farming in ${selectedSeason} season!`
        : `${crop.name} is not recommended for ${selectedSeason} season. It's better suited for ${crop.season} season.`
    });
  };

  return (
    <div className="min-h-[calc(100vh-80px)]">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="card dark:bg-gray-800">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Seasonal Crop Guide</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <select
                className="input-field dark:bg-gray-700 dark:text-white dark:border-gray-600"
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value)}
              >
                <option value="">Select a season</option>
                <option value="summer">Summer</option>
                <option value="winter">Winter</option>
                <option value="monsoon">Monsoon</option>
              </select>
            </div>

            <div className="flex space-x-4">
              <input
                type="text"
                placeholder="Search for a specific crop..."
                className="input-field flex-1 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                value={searchCrop}
                onChange={(e) => setSearchCrop(e.target.value)}
              />
              <button
                onClick={handleCropSearch}
                className="btn-primary dark:bg-blue-600 dark:hover:bg-blue-700"
                disabled={!selectedSeason || !searchCrop}
              >
                Check Suitability
              </button>
            </div>
          </div>

          {searchResult && (
            <div className={`p-4 rounded-lg mb-8 ${
              searchResult.found && searchResult.crop?.season === selectedSeason
                ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                : 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
            }`}>
              <p className="text-lg">{searchResult.message}</p>
              {searchResult.found && searchResult.crop && (
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Growing Conditions:</h4>
                  <ul className="list-disc list-inside">
                    {searchResult.crop.conditions.map((condition, idx) => (
                      <li key={idx}>{condition}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {selectedSeason && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {seasonalCrops[selectedSeason as keyof typeof seasonalCrops].map((crop, index) => (
                <div key={index} className="p-4 bg-white dark:bg-gray-700 rounded-lg shadow">
                  <h3 className="text-xl font-semibold text-blue-700 dark:text-blue-400 mb-3">{crop.name}</h3>
                  
                  <div>
                    <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Growing Conditions:</h4>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      {crop.conditions.map((condition, idx) => (
                        <li key={idx}>{condition}</li>
                      ))}
                    </ul>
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