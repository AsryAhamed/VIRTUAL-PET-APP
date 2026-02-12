import React, { useState } from 'react';
import { Utensils, Gamepad2, Moon, Sparkles, RotateCcw } from 'lucide-react';

const PetAction = ({ onAction, onReset }) => {
  const [activeAction, setActiveAction] = useState(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const actions = [
    {
      id: 'feed',
      name: 'Feed',
      icon: Utensils,
      color: 'bg-orange-500 hover:bg-orange-600',
      description: '+30 Hunger, +5 Happy'
    },
    {
      id: 'play',
      name: 'Play',
      icon: Gamepad2,
      color: 'bg-green-500 hover:bg-green-600',
      description: '+25 Happy, -15 Energy'
    },
    {
      id: 'sleep',
      name: 'Sleep',
      icon: Moon,
      color: 'bg-blue-500 hover:bg-blue-600',
      description: '+40 Energy, +5 Happy'
    },
    {
      id: 'clean',
      name: 'Clean',
      icon: Sparkles,
      color: 'bg-purple-500 hover:bg-purple-600',
      description: '+20 Happy, +10 Health'
    }
  ];

  const handleAction = (actionId) => {
    setActiveAction(actionId);
    onAction(actionId);
    setTimeout(() => setActiveAction(null), 500);
  };

  const handleResetConfirm = () => {
    onReset();
    setShowResetConfirm(false);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 pet-card-shadow">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Pet Actions</h2>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => handleAction(action.id)}
              className={`${action.color} text-white rounded-2xl p-6 transition-all button-hover ${
                activeAction === action.id ? 'scale-95' : ''
              }`}
            >
              <Icon className="w-8 h-8 mx-auto mb-2" />
              <div className="font-bold text-lg mb-1">{action.name}</div>
              <div className="text-xs opacity-90">{action.description}</div>
            </button>
          );
        })}
      </div>

      {/* Reset Button */}
      <div className="border-t-2 border-gray-200 pt-6">
        {!showResetConfirm ? (
          <button
            onClick={() => setShowResetConfirm(true)}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-xl transition-all button-hover flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reset Pet
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-center text-gray-700 font-semibold">
              Are you sure? This will delete your pet!
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-xl transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleResetConfirm}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition-all"
              >
                Confirm
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetAction;