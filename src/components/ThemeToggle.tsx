import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../theme';

export default function ThemeToggle({ small }: { small?: boolean }) {
  const { theme, toggle } = useTheme();

  if (small) {
    return (
      <button
        onClick={toggle}
        aria-label="Toggle theme"
        className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
      >
        {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
      </button>
    );
  }

  // Desktop: show a slightly larger icon representing the current theme
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
    >
      {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
