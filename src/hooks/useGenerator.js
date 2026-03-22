/**
 * useGenerator.js - Хук для генерации игрового контента
 */

import { useState, useCallback, useMemo } from 'react';
import { generateCharacter, generateEvent, generateLocation, rollDice } from '../utils/generators';

export function useGenerator() {
  const [currentCharacter, setCurrentCharacter] = useState(null);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [diceHistory, setDiceHistory] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateNewCharacter = useCallback(() => {
    setIsGenerating(true);
    try {
      const character = generateCharacter();
      setCurrentCharacter(character);
      return character;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const generateNewEvent = useCallback(() => {
    setIsGenerating(true);
    try {
      const event = generateEvent();
      setCurrentEvent(event);
      return event;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const generateNewLocation = useCallback(() => {
    setIsGenerating(true);
    try {
      const location = generateLocation();
      setCurrentLocation(location);
      return location;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const roll = useCallback((sides, count = 1) => {
    try {
      const result = rollDice(sides, count);
      setDiceHistory(prev => [{ id: Date.now(), sides, count, total: result.total, results: result.results, timestamp: new Date().toISOString() }, ...prev].slice(0, 20));
      return result;
    } catch (error) {
      console.error('Error rolling dice:', error);
      return { results: [], total: 0 };
    }
  }, []);

  const clearDiceHistory = useCallback(() => setDiceHistory([]), []);
  const resetAll = useCallback(() => {
    setCurrentCharacter(null);
    setCurrentEvent(null);
    setCurrentLocation(null);
    setDiceHistory([]);
  }, []);

  const stats = useMemo(() => ({
    hasCharacter: !!currentCharacter,
    hasEvent: !!currentEvent,
    hasLocation: !!currentLocation,
    totalRolls: diceHistory.length,
    lastRoll: diceHistory[0] || null,
  }), [currentCharacter, currentEvent, currentLocation, diceHistory]);

  return {
    currentCharacter, currentEvent, currentLocation, diceHistory, isGenerating, stats,
    generateNewCharacter, generateNewEvent, generateNewLocation, roll, clearDiceHistory, resetAll
  };
}