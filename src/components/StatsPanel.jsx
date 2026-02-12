import React from 'react';
import { Heart, Battery, Smile, Utensils, Trophy, Calendar } from 'lucide-react';

const StatsPanel = ({ pet }) => {
  const stats = [
    { 
      name: 'Hunger', 
      value: pet.stats.hunger, 
      icon: Utensils, 
      color: 'bg-orange-500',
      bgColor: 'bg-orange-100'
    },
    { 
      name: 'Energy', 
      value: pet.stats.energy, 
      icon: Battery, 
      color: 'bg-green-500',
      bgColor: 'bg-green-100'
    },
    { 
      name: 'Happiness', 
      value: pet.stats.happiness, 
      icon: Smile, 
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-100'
    },
    { 
      name: 'Health', 
      value: pet.stats.health, 
      icon: Heart, 
      color: 'bg-red-500',
      bgColor: 'bg-red-100'
    }
  ];

  const getStatColor = (value) => {
    if (value >= 70) return 'bg-green-500';
    if (value >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 pet-card-shadow">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Trophy className="w-6 h-6 text-purple-500" />
        Pet Statistics
      </h2>

      {/* Stats Bars */}
      <div className="space-y-4 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-700">{stat.name}</span>
                </div>
                <span className="font-bold text-gray-800">{Math.round(stat.value)}%</span>
              </div>
              <div className={`w-full h-3 ${stat.bgColor} rounded-full overflow-hidden`}>
                <div
                  className={`h-full ${getStatColor(stat.value)} stat-bar-animation rounded-full`}
                  style={{ width: `${stat.value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-purple-50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-gray-600">Age</span>
          </div>
          <p className="text-2xl font-bold text-purple-600">{pet.daysAlive} days</p>
        </div>

        <div className="bg-pink-50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Trophy className="w-4 h-4 text-pink-600" />
            <span className="text-sm text-gray-600">Stage</span>
          </div>
          <p className="text-2xl font-bold text-pink-600">{pet.evolutionStage + 1}/3</p>
        </div>
      </div>

      {/* Health Warning */}
      {pet.stats.health < 30 && (
        <div className="mt-4 bg-red-50 border-2 border-red-200 rounded-xl p-4">
          <p className="text-red-600 font-semibold text-center">
            ⚠️ Your pet needs immediate care!
          </p>
        </div>
      )}
    </div>
  );
};

export default StatsPanel;