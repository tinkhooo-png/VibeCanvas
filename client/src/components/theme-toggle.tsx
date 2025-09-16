import { useTheme } from './theme-provider';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-20 z-50 px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus-visible:ring-2 focus-visible:ring-sunset-300 focus-visible:outline-none"
      data-testid="theme-toggle"
      aria-label={`${theme === 'dark' ? '라이트' : '다크'} 모드로 변경`}
    >
      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
        {theme === 'dark' ? 'Light' : 'Dark'}
      </span>
    </button>
  );
}