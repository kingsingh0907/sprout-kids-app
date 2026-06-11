/**
 * Rewards Context
 * Manages coins, badges, and discovered items across the app
 * Persists data to AsyncStorage for offline use
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const RewardsContext = createContext();

const STORAGE_KEY = '@sprout_rewards';

const initialState = {
  coins: 0,
  badges: [],
  discoveries: [],
  totalScans: 0,
};

export function RewardsProvider({ children }) {
  const [rewards, setRewards] = useState(initialState);
  const [loaded, setLoaded] = useState(false);

  // Load saved rewards on mount
  useEffect(() => {
    loadRewards();
  }, []);

  const loadRewards = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        setRewards(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to load rewards:', e);
    } finally {
      setLoaded(true);
    }
  };

  const saveRewards = async (newRewards) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newRewards));
    } catch (e) {
      console.warn('Failed to save rewards:', e);
    }
  };

  const addCoins = useCallback((amount) => {
    setRewards((prev) => {
      const updated = { ...prev, coins: prev.coins + amount };
      saveRewards(updated);
      return updated;
    });
  }, []);

  const addBadge = useCallback((badge) => {
    setRewards((prev) => {
      if (prev.badges.find((b) => b.id === badge.id)) return prev;
      const updated = { ...prev, badges: [...prev.badges, badge] };
      saveRewards(updated);
      return updated;
    });
  }, []);

  const addDiscovery = useCallback((item) => {
    setRewards((prev) => {
      const updated = {
        ...prev,
        discoveries: [...prev.discoveries, { ...item, timestamp: Date.now() }],
        totalScans: prev.totalScans + 1,
      };
      saveRewards(updated);
      return updated;
    });
  }, []);

  const resetRewards = useCallback(async () => {
    setRewards(initialState);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <RewardsContext.Provider
      value={{
        ...rewards,
        loaded,
        addCoins,
        addBadge,
        addDiscovery,
        resetRewards,
      }}
    >
      {children}
    </RewardsContext.Provider>
  );
}

export function useRewards() {
  const context = useContext(RewardsContext);
  if (!context) {
    throw new Error('useRewards must be used within a RewardsProvider');
  }
  return context;
}
