import {
  BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend
} from 'recharts';

const barData = [
  
  { server: 'A', load: 65 },
  { server: 'B', load: 50 },
  { server: 'C', load: 90 },
];

const lineData = [
  { time: '10 AM', cpu: 40 },
  { time: '11 AM', cpu: 65 },
  { time: '12 PM', cpu: 70 },
];

const pieData = [
  { name: 'Used', value: 70 },
  { name: 'Free', value: 30 },
];

const COLORS = ['#3b82f6', '#10b981'];

const ServerStats = () => {
  return (
    <div className="grid md:grid-cols-2 gap-6 mt-6">
      {/* Bar Chart */}
      <div className="bg-white dark:bg-gray-900 md:py-4 rounded-2xl shadow">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Server Load</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={barData}>
            <Tooltip />
            <Legend />
            <Bar dataKey="load" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart */}
      <div className="bg-white dark:bg-gray-900 md:py-6 rounded-2xl shadow">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">CPU Usage</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={lineData}>
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="cpu" stroke="#10b981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="bg-white dark:bg-gray-900 md:py-8 px-4 rounded-xl shadow col-span-25% md:col-span-1.5">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Disk Usage</h2>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart >
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ServerStats;
