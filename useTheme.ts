import { useState, useEffect } from 'react';
import { ThemeMode } from '../types';
import { saveUserPreferences, getUserPreferences } from '../services/firebaseService';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('studyforge_theme') as ThemeMode;
    return saved || 'light';
  });

  // On initial mount, load user preferences from Firestore if available
  useEffect(() => {
    getUserPreferences().then(prefs => {
      if (prefs?.selectedTheme && (prefs.selectedTheme === 'light' || prefs.selectedTheme === 'dark')) {
        setTheme(prefs.selectedTheme as ThemeMode);
      }
    }).catch(err => console.warn('Could not load user_preferences:', err));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
    localStorage.setItem('studyforge_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => {
      const nextTheme = prev === 'dark' ? 'light' : 'dark';
      saveUserPreferences({ selectedTheme: nextTheme }).catch(err =>
        console.warn('Could not save theme preference to Firestore:', err)
      );
      return nextTheme;
    });
  };

  return { theme, setTheme, toggleTheme };
}
