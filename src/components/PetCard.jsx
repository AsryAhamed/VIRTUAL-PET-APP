import React, { useState, useEffect } from 'react';
import { PET_TYPES, PET_MOODS } from '../utils/petConfig';
import { Sparkles } from 'lucide-react';

const PetCard = ({ pet }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentSound, setCurrentSound] = useState('');

  const petType = PET_TYPES[pet.type];
  const mood = PET_MOODS[pet.mood];
  const evolutionName = petType.evolutionStages[pet.evolutionStage];

  // Pet size based on evolution
  const getPetSize = () => {
    switch (pet.evolutionStage) {
      case 0: return 'text-8xl';
      case 1: return 'text-9xl';
      case 2: return 'text-[10rem]';
      default: return 'text-8xl';
    }
  };

  // Animate pet on mood change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 1000);
    return () => clearTimeout(timer);
  }, [pet.mood]);

  // Show random sound
  const showSound = () => {
    const sounds = petType.sounds;
    const randomSound = sounds[Math.floor(Math.random() * sounds.length)];
    setCurrentSound(randomSound);
    setTimeout(() => setCurrentSound(''), 2000);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 pet-card-shadow">
      {/* Pet Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <h2 className="text-3xl font-bold text-gray-800">{pet.name}</h2>
          {pet.evolutionStage > 0 && (
            <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse" />
          )}
        </div>
        <div className="flex items-center justify-center gap-2 text-gray-600">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${petType.color} text-white`}>
            {evolutionName}
          </span>
          <span className="text-sm">• {pet.daysAlive} days old</span>
        </div>
      </div>

      {/* Pet Display */}
      <div 
        className="relative mb-6 cursor-pointer"
        onClick={showSound}
      >
        <div className="flex justify-center items-center h-64 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl relative overflow-hidden">
          {/* Pet Emoji */}
          <div className={`${getPetSize()} ${isAnimating ? 'animate-bounce' : ''} transition-all duration-300`}>
            {petType.emoji}
          </div>

          {/* Mood Indicator */}
          <div className="absolute top-4 right-4 text-4xl animate-pulse">
            {mood.emoji}
          </div>

          {/* Sound Bubble */}
          {currentSound && (
            <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-lg animate-bounce">
              <span className="text-lg font-bold text-gray-800">{currentSound}</span>
            </div>
          )}
        </div>
      </div>

      {/* Mood Message */}
      <div className="text-center">
        <div className="bg-gray-100 rounded-2xl px-6 py-3 inline-block">
          <p className="text-gray-700 font-medium">{mood.message}</p>
        </div>
      </div>
    </div>
  );
};

export default PetCard;