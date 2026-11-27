import { Moon, Sun } from 'lucide-react';
import './ThemeToggle.css';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
    >
      <span className={`theme-toggle__icon ${isDark ? 'is-active' : ''}`} aria-hidden="true">
        <Moon size={18} />
      </span>
      <span className={`theme-toggle__icon ${!isDark ? 'is-active' : ''}`} aria-hidden="true">
        <Sun size={18} />
      </span>
    </button>
  );
}
