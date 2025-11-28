interface ChartProps {
  data: Array<{ date: string; visibility: number }>;
  height?: number;
}

export default function Chart({ data, height = 300 }: ChartProps) {
  if (!data || data.length === 0) return null;

  const maxValue = Math.max(...data.map(d => d.visibility), 100);
  const minValue = Math.min(...data.map(d => d.visibility), 0);
  const range = maxValue - minValue;
  
  const width = 800;
  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  
  const xStep = chartWidth / (data.length - 1);
  
  const points = data.map((d, i) => {
    const x = padding.left + i * xStep;
    const y = padding.top + chartHeight - ((d.visibility - minValue) / range) * chartHeight;
    return { x, y, ...d };
  });
  
  const pathData = points.map((p, i) => 
    `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
  ).join(' ');

  return (
    <div className="w-full overflow-x-auto">
      <svg width={width} height={height} className="text-gray-600 dark:text-gray-400">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((value) => {
          const y = padding.top + chartHeight - ((value - minValue) / range) * chartHeight;
          return (
            <g key={value}>
              <line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.1"
              />
              <text
                x={padding.left - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="12"
                fill="currentColor"
                opacity="0.6"
              >
                {value}%
              </text>
            </g>
          );
        })}
        
        {/* Line path */}
        <path
          d={pathData}
          fill="none"
          stroke="rgb(59, 130, 246)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Area under the line */}
        <path
          d={`${pathData} L ${points[points.length - 1].x} ${padding.top + chartHeight} L ${padding.left} ${padding.top + chartHeight} Z`}
          fill="rgb(59, 130, 246)"
          opacity="0.1"
        />
        
        {/* Data points */}
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="4"
            fill="rgb(59, 130, 246)"
            stroke="white"
            strokeWidth="2"
          />
        ))}
        
        {/* X-axis labels */}
        {points.map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={height - padding.bottom + 25}
            textAnchor="middle"
            fontSize="12"
            fill="currentColor"
            opacity="0.6"
          >
            {p.date}
          </text>
        ))}
      </svg>
    </div>
  );
}

