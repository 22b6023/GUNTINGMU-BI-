import {
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  Users,
  Scissors,
  XCircle,
  Award,
  Instagram,
  Zap,
  Search,
  User
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  Legend
} from 'recharts';

export default function App() {
  // Revenue trend data
  const revenueData = [
    { date: 'Week 1', revenue: 4200 },
    { date: 'Week 2', revenue: 5800 },
    { date: 'Week 3', revenue: 4900 },
    { date: 'Week 4', revenue: 6100 },
    { date: 'Week 5', revenue: 7800 },
  ];

  // Booking status data
  const bookingStatusData = [
    { name: 'Completed', value: 395, color: '#fb923c' },
    { name: 'Cancelled', value: 28, color: '#64748b' },
    { name: 'No-show', value: 14, color: '#374151' },
  ];

  // Revenue by barber data
  const barberRevenueData = [
    { name: 'Rayyan', revenue: 8500 },
    { name: 'Aiman', revenue: 7200 },
    { name: 'Hafiz', revenue: 5300 },
    { name: 'Zaki', revenue: 2800 },
  ];

  // Customer acquisition by channel
  const channelData = [
    { name: 'Instagram', value: 45, color: '#fb923c' },
    { name: 'TikTok', value: 28, color: '#f97316' },
    { name: 'Referral', value: 18, color: '#ea580c' },
    { name: 'Other', value: 9, color: '#64748b' },
  ];

  // Top services data
  const servicesData = [
    { name: 'Haircut', bookings: 285 },
    { name: 'Beard Trim', bookings: 142 },
    { name: 'Wash', bookings: 98 },
    { name: 'Treatment', bookings: 52 },
  ];

  // Busiest booking hours
  const bookingHoursData = [
    { hour: '9-11', bookings: 32 },
    { hour: '11-13', bookings: 58 },
    { hour: '13-15', bookings: 45 },
    { hour: '15-17', bookings: 89 },
    { hour: '17-19', bookings: 125 },
    { hour: '19-21', bookings: 88 },
  ];

  return (
    <div className="dark min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-[#111111] sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-white tracking-tight">GuntingMu BI Dashboard</h1>
            <p className="text-sm text-gray-400 mt-0.5">Business performance overview</p>
          </div>

          <div className="flex items-center gap-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search metrics..."
                className="bg-[#1a1a1a] border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent w-64"
              />
            </div>

            {/* Date filter */}
            <div className="flex items-center gap-2 bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-300">Last 30 Days</span>
            </div>

            {/* Profile */}
            <div className="flex items-center gap-3 bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="text-sm">
                <div className="text-gray-200">Admin</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-8 py-8 space-y-8">

        {/* KPI Overview Section */}
        <section>
          <div className="grid grid-cols-5 gap-6">
            {/* Total Revenue */}
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-400 mb-2">Total Revenue</p>
                  <p className="text-3xl text-white mb-2">BND 23.8K</p>
                  <div className="flex items-center gap-1.5 text-sm">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-green-500">+12.5%</span>
                    <span className="text-gray-500">vs last month</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </div>

            {/* Total Bookings */}
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-400 mb-2">Total Bookings</p>
                  <p className="text-3xl text-white mb-2">437</p>
                  <div className="flex items-center gap-1.5 text-sm">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-green-500">+8.3%</span>
                    <span className="text-gray-500">vs last month</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </div>

            {/* Average Order Value */}
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-400 mb-2">Average Order Value</p>
                  <p className="text-3xl text-white mb-2">BND 54</p>
                  <div className="flex items-center gap-1.5 text-sm">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-green-500">+3.8%</span>
                    <span className="text-gray-500">vs last month</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </div>

            {/* Repeat Customer Rate */}
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-400 mb-2">Repeat Customer Rate</p>
                  <p className="text-3xl text-white mb-2">32%</p>
                  <div className="flex items-center gap-1.5 text-sm">
                    <TrendingDown className="w-4 h-4 text-red-500" />
                    <span className="text-red-500">-2.1%</span>
                    <span className="text-gray-500">vs last month</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </div>

            {/* No-show Rate */}
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-400 mb-2">No-show Rate</p>
                  <p className="text-3xl text-white mb-2">4%</p>
                  <div className="flex items-center gap-1.5 text-sm">
                    <TrendingUp className="w-4 h-4 text-red-500" />
                    <span className="text-red-500">+0.5%</span>
                    <span className="text-gray-500">vs last month</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Insights Section */}
        <section>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Best Performing Barber</p>
                  <p className="text-xl text-white mt-1">Rayyan</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Top Marketing Channel</p>
                  <p className="text-xl text-white mt-1">Instagram</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                  <Scissors className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Most Popular Service</p>
                  <p className="text-xl text-white mt-1">Haircut</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Performance Trends Section */}
        <section>
          <div className="grid grid-cols-3 gap-6">
            {/* Revenue Trend - takes 2 columns */}
            <div className="col-span-2 bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Revenue Trend</h3>
                <p className="text-sm text-gray-400 mt-1">Weekly revenue performance</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fb923c" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#fb923c" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis
                    dataKey="date"
                    stroke="#6b7280"
                    tick={{ fill: '#9ca3af' }}
                    axisLine={{ stroke: '#374151' }}
                  />
                  <YAxis
                    stroke="#6b7280"
                    tick={{ fill: '#9ca3af' }}
                    axisLine={{ stroke: '#374151' }}
                    tickFormatter={(value) => `${value/1000}K`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    formatter={(value) => [`BND ${value}`, 'Revenue']}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#fb923c"
                    strokeWidth={3}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Booking Status */}
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Booking Status</h3>
                <p className="text-sm text-gray-400 mt-1">Distribution overview</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={bookingStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {bookingStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {bookingStatusData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm text-gray-400">{item.name}</span>
                    </div>
                    <span className="text-sm text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Staff and Marketing Performance Section */}
        <section>
          <div className="grid grid-cols-2 gap-6">
            {/* Revenue by Barber */}
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Revenue by Barber</h3>
                <p className="text-sm text-gray-400 mt-1">Individual performance comparison</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barberRevenueData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis
                    type="number"
                    stroke="#6b7280"
                    tick={{ fill: '#9ca3af' }}
                    axisLine={{ stroke: '#374151' }}
                    tickFormatter={(value) => `${value/1000}K`}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="#6b7280"
                    tick={{ fill: '#9ca3af' }}
                    axisLine={{ stroke: '#374151' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    formatter={(value) => [`BND ${value}`, 'Revenue']}
                  />
                  <Bar dataKey="revenue" fill="#fb923c" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Customer Acquisition by Channel */}
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Customer Acquisition by Channel</h3>
                <p className="text-sm text-gray-400 mt-1">Marketing source breakdown</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={channelData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {channelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    formatter={(value) => [`${value}%`, 'Share']}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {channelData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-gray-400">{item.name}</span>
                    <span className="text-sm text-white ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Service and Demand Analysis Section */}
        <section>
          <div className="grid grid-cols-2 gap-6">
            {/* Top Services */}
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Top Services</h3>
                <p className="text-sm text-gray-400 mt-1">Most requested services</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={servicesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis
                    dataKey="name"
                    stroke="#6b7280"
                    tick={{ fill: '#9ca3af' }}
                    axisLine={{ stroke: '#374151' }}
                  />
                  <YAxis
                    stroke="#6b7280"
                    tick={{ fill: '#9ca3af' }}
                    axisLine={{ stroke: '#374151' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    formatter={(value) => [value, 'Bookings']}
                  />
                  <Bar dataKey="bookings" fill="#fb923c" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Busiest Booking Hours */}
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Busiest Booking Hours</h3>
                <p className="text-sm text-gray-400 mt-1">Peak demand time slots</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bookingHoursData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis
                    dataKey="hour"
                    stroke="#6b7280"
                    tick={{ fill: '#9ca3af' }}
                    axisLine={{ stroke: '#374151' }}
                  />
                  <YAxis
                    stroke="#6b7280"
                    tick={{ fill: '#9ca3af' }}
                    axisLine={{ stroke: '#374151' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    formatter={(value) => [value, 'Bookings']}
                  />
                  <Bar dataKey="bookings" fill="#fb923c" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 pb-4 border-t border-gray-800">
          <p className="text-center text-sm text-gray-500">
            Evidence-driven decisions for sustainable barbershop growth
          </p>
        </footer>
      </main>
    </div>
  );
}