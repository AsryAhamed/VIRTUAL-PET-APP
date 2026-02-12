import { useState, useEffect, useCallback, useRef } from 'react';
import { 
  INITIAL_STATS, 
  STAT_DECREASE_RATE, 
  ACTION_EFFECTS, 
  EVOLUTION_THRESHOLDS,
  PET_TYPES 
} from '../utils/petConfig';
import { savePetData, loadPetData, saveActionHistory } from '../utils/localStorage';

export const usePet = () => {
  const [pet, setPet] = useState(null);
  // eslint-disable-next-line no-unused-vars, react-hooks/purity
  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const intervalRef = useRef(null);

  // Load pet data on mount
  useEffect(() => {
    const savedPet = loadPetData();
    if (savedPet) {
      setPet(savedPet);
      setLastUpdate(savedPet.lastUpdate || Date.now());
    }
  }, []);

  // Calculate days alive
  const calculateDaysAlive = useCallback((birthDate) => {
    const now = new Date();
    const birth = new Date(birthDate);
    const diffTime = Math.abs(now - birth);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }, []);

  // Get evolution stage
  const getEvolutionStage = useCallback((daysAlive) => {
    if (daysAlive >= EVOLUTION_THRESHOLDS.stage3) return 2;
    if (daysAlive >= EVOLUTION_THRESHOLDS.stage2) return 1;
    return 0;
  }, []);

  // Calculate health based on stats
  const calculateHealth = useCallback((stats) => {
    const avgStats = (stats.hunger + stats.energy + stats.happiness) / 3;
    return Math.max(0, Math.min(100, avgStats));
  }, []);

  // Get pet mood
  const getPetMood = useCallback((stats) => {
    if (stats.health < 30) return 'sick';
    if (stats.hunger < 30) return 'hungry';
    if (stats.energy < 30) return 'tired';
    if (stats.happiness < 30) return 'sad';
    if (stats.happiness > 80 && stats.energy > 80) return 'energetic';
    return 'happy';
  }, []);

  // Decrease stats over time
  const decreaseStats = useCallback(() => {
    if (!pet) return;

    setPet(prevPet => {
      const newStats = {
        hunger: Math.max(0, prevPet.stats.hunger - STAT_DECREASE_RATE.hunger),
        energy: Math.max(0, prevPet.stats.energy - STAT_DECREASE_RATE.energy),
        happiness: Math.max(0, prevPet.stats.happiness - STAT_DECREASE_RATE.happiness)
      };

      const newHealth = calculateHealth(newStats);
      const daysAlive = calculateDaysAlive(prevPet.birthDate);
      const evolutionStage = getEvolutionStage(daysAlive);

      const updatedPet = {
        ...prevPet,
        stats: { ...newStats, health: newHealth },
        daysAlive,
        evolutionStage,
        mood: getPetMood({ ...newStats, health: newHealth }),
        lastUpdate: Date.now()
      };

      savePetData(updatedPet);
      return updatedPet;
    });
  }, [pet, calculateHealth, calculateDaysAlive, getEvolutionStage, getPetMood]);

  // Start auto-decrease interval
  useEffect(() => {
    if (pet) {
      intervalRef.current = setInterval(() => {
        decreaseStats();
      }, 60000); // Decrease every minute

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [pet, decreaseStats]);

  // Adopt a new pet
  const adoptPet = useCallback((name, type) => {
    const newPet = {
      name,
      type,
      birthDate: new Date().toISOString(),
      stats: { ...INITIAL_STATS },
      daysAlive: 0,
      evolutionStage: 0,
      mood: 'happy',
      lastUpdate: Date.now()
    };

    setPet(newPet);
    savePetData(newPet);
    saveActionHistory({ type: 'adopt', petName: name, petType: type });
  }, []);

  // Perform action on pet
  const performAction = useCallback((actionType) => {
    if (!pet) return;

    setPet(prevPet => {
      const effects = ACTION_EFFECTS[actionType];
      const newStats = {
        hunger: Math.min(100, Math.max(0, prevPet.stats.hunger + (effects.hunger || 0))),
        energy: Math.min(100, Math.max(0, prevPet.stats.energy + (effects.energy || 0))),
        happiness: Math.min(100, Math.max(0, prevPet.stats.happiness + (effects.happiness || 0)))
      };

      const newHealth = calculateHealth(newStats);

      const updatedPet = {
        ...prevPet,
        stats: { ...newStats, health: newHealth },
        mood: getPetMood({ ...newStats, health: newHealth }),
        lastUpdate: Date.now()
      };

      savePetData(updatedPet);
      saveActionHistory({ type: actionType, petName: pet.name });
      return updatedPet;
    });
  }, [pet, calculateHealth, getPetMood]);

  // Reset pet
  const resetPet = useCallback(() => {
    setPet(null);
    localStorage.removeItem('virtualPetData');
  }, []);

  return {
    pet,
    adoptPet,
    performAction,
    resetPet
  };
};