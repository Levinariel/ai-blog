export default function FAQ({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <section aria-label="Frequently Asked Questions" className="mt-12 border-t border-gray-200 dark:border-gray-700 pt-8">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">Frequently Asked Questions</h2>
      <dl className="space-y-6">
        {items.map(({ question, answer }) => (
          <div key={question} className="border border-gray-200 dark:border-gray-700 rounded-lg p-5">
            <dt className="font-semibold text-lg dark:text-white mb-2">
              {question}
            </dt>
            <dd className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
