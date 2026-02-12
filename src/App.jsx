import { usePet } from './hooks/usePet';
import AdoptPet from './components/AdoptPet';
import PetCard from './components/PetCard';
import StatsPanel from './components/StatsPanel';
import PetAction from './components/PetAction';
import './App.css';

function App() {
  const { pet, adoptPet, performAction, resetPet } = usePet();

  if (!pet) {
    return (
      <div className="app-container">
        <AdoptPet onAdopt={adoptPet} />
      </div>
    );
  }

  return (
    <div className="app-container min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">
            Virtual Pet App
          </h1>
          <p className="text-white text-lg opacity-90">
            Take care of your beloved companion!
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <PetCard pet={pet} />
            <PetAction onAction={performAction} onReset={resetPet} />
          </div>

          {/* Right Column */}
          <div>
            <StatsPanel pet={pet} />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-white opacity-75">
          <p className="text-sm">
            💡 Tip: Click on your pet to hear them speak!
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;