export function Footer() {
  return (
    <footer className="mt-auto py-4 px-4 text-center border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        만든이: <a 
          href="https://gwgho.oopy.io" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-purple-600 dark:text-purple-400 hover:underline transition-colors"
        >
          gwgho.oopy.io
        </a>
      </p>
    </footer>
  );
}