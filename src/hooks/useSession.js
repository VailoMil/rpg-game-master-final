/**
 * useSession.js - Хук для управления игровой сессией
 */

import { useState, useCallback, useMemo } from 'react';
import { useStorage } from './useStorage';
import { useGenerator } from './useGenerator';

export function useSession(sessionId) {
  const { data: session, saveData: saveSession, loading } = useStorage(`session_${sessionId}`, null);
  const { roll: rollDice } = useGenerator();
  const [notes, setNotes] = useState(session?.notes || '');
  const [diceLog, setDiceLog] = useState(session?.diceLog || []);

  const addNote = useCallback(async (noteText) => {
    const timestamp = new Date().toISOString();
    const newNote = { id: timestamp, text: noteText, timestamp };
    const updatedNotes = [...(session?.notes || []), newNote];
    await saveSession({ ...session, notes: updatedNotes });
    setNotes(updatedNotes);
  }, [session, saveSession]);

  const roll = useCallback(async (sides, count = 1) => {
    const result = rollDice(sides, count);
    const logEntry = {
      id: `${Date.now()}_${Math.random()}`,
      sides, count, total: result.total, results: result.results,
      timestamp: new Date().toISOString(),
    };
    const updatedLog = [...(session?.diceLog || []), logEntry];
    await saveSession({ ...session, diceLog: updatedLog });
    setDiceLog(updatedLog);
    return result;
  }, [session, saveSession, rollDice]);

  const updateNotes = useCallback(async (text) => {
    await saveSession({ ...session, notes: text });
    setNotes(text);
  }, [session, saveSession]);

  const clearLog = useCallback(async () => {
    await saveSession({ ...session, diceLog: [] });
    setDiceLog([]);
  }, [session, saveSession]);

  const sessionStats = useMemo(() => ({
    duration: session?.startTime ? (Date.now() - new Date(session.startTime).getTime()) / 60000 : 0,
    totalRolls: session?.diceLog?.length || 0,
    notesCount: session?.notes?.length || 0,
  }), [session]);

  return {
    session, loading, notes, diceLog, sessionStats,
    addNote, roll, updateNotes, clearLog,
  };
}