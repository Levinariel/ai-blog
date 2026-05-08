export default function Stat({ value, label, source, sourceUrl }) {
  return (
    <figure className="my-6 text-center bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
      <strong className="block text-4xl font-extrabold text-blue-600 dark:text-blue-400">
        {value}
      </strong>
      <figcaption className="mt-2 text-gray-700 dark:text-gray-300">
        {label}
        {source && (
          <>
            {' — '}
            {sourceUrl ? (
              <cite>
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-gray-500 dark:text-gray-400 not-italic"
                >
                  {source}
                </a>
              </cite>
            ) : (
              <cite className="not-italic text-gray-500 dark:text-gray-400">{source}</cite>
            )}
          </>
        )}
      </figcaption>
    </figure>
  );
}
