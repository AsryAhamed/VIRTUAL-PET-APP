import React, { useState } from 'react';
import { PET_TYPES } from '../utils/petConfig';
import { Heart } from 'lucide-react';

const AdoptPet = ({ onAdopt }) => {
  const [petName, setPetName] = useState('');
  const [selectedType, setSelectedType] = useState('dog');

  const handleAdopt = () => {
    if (petName.trim()) {
      onAdopt(petName.trim(), selectedType);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full pet-card-shadow">
        <div className="text-center mb-8">
          <Heart className="w-16 h-16 text-pink-500 mx-auto mb-4 animate-pulse" />
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Adopt a Pet!</h1>
          <p className="text-gray-600">Choose your perfect companion</p>
        </div>

        <div className="space-y-6">
          {/* Pet Name Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Pet Name
            </label>
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Enter your pet's name"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
              maxLength={20}
            />
          </div>

          {/* Pet Type Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Choose Pet Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(PET_TYPES).map(([key, type]) => (
                <button
                  key={key}
                  onClick={() => setSelectedType(key)}
                  className={`p-4 rounded-xl border-2 transition-all button-hover ${
                    selectedType === key
                      ? 'border-purple-500 bg-purple-50 scale-105'
                      : 'border-gray-300 hover:border-purple-300'
                  }`}
                >
                  <div className="text-4xl mb-2">{type.emoji}</div>
                  <div className="text-sm font-semibold text-gray-700">{type.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Adopt Button */}
          <button
            onClick={handleAdopt}
            disabled={!petName.trim()}
            className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all button-hover ${
              petName.trim()
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Adopt {petName.trim() || 'Pet'}!
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdoptPet;