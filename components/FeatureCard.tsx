interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  image?: string;
}

export default function FeatureCard({ icon, title, description, image }: FeatureCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
      <div className="p-8">
        <div className="mb-4">{icon}</div>
        <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {description}
        </p>
      </div>
      {image && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 p-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 h-48 flex items-center justify-center">
            <span className="text-gray-400">{image}</span>
          </div>
        </div>
      )}
    </div>
  );
}

