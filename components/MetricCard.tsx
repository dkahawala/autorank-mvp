interface MetricCardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  variant?: "default" | "primary" | "warning" | "danger";
}

export default function MetricCard({ 
  label, 
  value, 
  change, 
  trend = "neutral",
  variant = "default" 
}: MetricCardProps) {
  const variantStyles = {
    default: "bg-gray-50 dark:bg-gray-700",
    primary: "bg-blue-50 dark:bg-blue-900/20",
    warning: "bg-yellow-50 dark:bg-yellow-900/20",
    danger: "bg-red-50 dark:bg-red-900/20",
  };

  const valueColors = {
    default: "text-gray-900 dark:text-white",
    primary: "text-blue-600 dark:text-blue-400",
    warning: "text-yellow-600 dark:text-yellow-400",
    danger: "text-red-600 dark:text-red-400",
  };

  return (
    <div className={`${variantStyles[variant]} rounded-lg p-6`}>
      <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
        {label}
      </div>
      <div className={`text-3xl font-bold mb-1 ${valueColors[variant]}`}>
        {value}
      </div>
      {change && (
        <div className="flex items-center text-sm">
          {trend === "up" && (
            <span className="text-green-600 dark:text-green-400">↑ {change}</span>
          )}
          {trend === "down" && (
            <span className="text-red-600 dark:text-red-400">↓ {change}</span>
          )}
          {trend === "neutral" && (
            <span className="text-gray-600 dark:text-gray-400">→ {change}</span>
          )}
        </div>
      )}
    </div>
  );
}

