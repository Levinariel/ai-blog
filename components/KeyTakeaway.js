export default function KeyTakeaway({ children }) {
  return (
    <aside
      aria-label="Key Takeaway"
      className="my-6 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-950/30 dark:border-blue-400 px-5 py-4 rounded-r-lg"
    >
      <p className="text-sm font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300 mb-1">
        Key Takeaway
      </p>
      <p className="text-gray-800 dark:text-gray-200 leading-relaxed">{children}</p>
    </aside>
  );
}
