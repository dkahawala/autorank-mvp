interface ResultsTableProps {
  data: Array<{
    prompt: string;
    yourProduct: boolean;
    competitor: string | null;
    position: number | null;
  }>;
}

export default function ResultsTable({ data }: ResultsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Prompt
            </th>
            <th className="text-center py-4 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Your Product
            </th>
            <th className="text-center py-4 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Position
            </th>
            <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Top Competitor
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50"
            >
              <td className="py-4 px-4 text-sm text-gray-900 dark:text-gray-100">
                {row.prompt}
              </td>
              <td className="py-4 px-4 text-center">
                {row.yourProduct ? (
                  <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
                ) : (
                  <span className="inline-block w-3 h-3 bg-red-500 rounded-full"></span>
                )}
              </td>
              <td className="py-4 px-4 text-center text-sm text-gray-700 dark:text-gray-300">
                {row.position ? `#${row.position}` : "—"}
              </td>
              <td className="py-4 px-4 text-sm text-gray-700 dark:text-gray-300">
                {row.competitor || "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

