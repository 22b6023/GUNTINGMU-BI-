import { useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  Calendar,
  DollarSign,
  Users,
  Scissors,
  XCircle,
  Award,
  Instagram,
  Search,
  User
} from 'lucide-react';
import {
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
  AreaChart
} from 'recharts';

type BookingRow = {
  Booking_ID: string;
  Customer_ID: string;
  Booking_Date: string | number;
  Booking_Time: string;
  Day_of_Week: string;
  Month_Name: string;
  Week_Num: number;
  Year: number;
  Month: number;
  Hour: number;
  Customer_Type: string;
  Booking_Status: string;
  Booking_Count: number;
  Completed_Flag: number;
  Cancelled_Flag: number;
  No_Show_Flag: number;
  Service_Type: string;
  Barber_Name: string;
  Base_Price_BND: number;
  Add_On_BND: number;
  Total_Amount_BND: number;
  Revenue_Completed_Only: number;
  Service_Duration_Min: number;
  Booked_Hours: number;
  Marketing_Channel: string;
  Rebooked_Within_24H: string;
  Return_Visit_Within_30_Days: string;
};

function parseExcelDate(value: any): Date | null {
  if (value === null || value === undefined || value === '') return null;

  if (value instanceof Date) return value;

  if (typeof value === 'number') {
    const excelEpoch = new Date(Date.UTC(1899, 11, 30));
    const jsDate = new Date(excelEpoch.getTime() + value * 86400000);
    return jsDate;
  }

  const asString = String(value).trim();

  const direct = new Date(asString);
  if (!isNaN(direct.getTime())) return direct;

  const parts = asString.split(/[\/\-]/);
  if (parts.length === 3) {
    const [a, b, c] = parts.map(Number);

    if (String(parts[0]).length === 4) {
      const d = new Date(a, b - 1, c);
      if (!isNaN(d.getTime())) return d;
    }

    const d = new Date(c, a - 1, b);
    if (!isNaN(d.getTime())) return d;
  }

  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);

  const [allBookingData, setAllBookingData] = useState<BookingRow[]>([]);

  const [startDate, setStartDate] = useState('2025-01-01');
  const [endDate, setEndDate] = useState('2025-06-30');

  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalBookings, setTotalBookings] = useState(0);
  const [averageOrderValue, setAverageOrderValue] = useState(0);
  const [repeatCustomerRate, setRepeatCustomerRate] = useState(0);
  const [noShowRate, setNoShowRate] = useState(0);

  const [bestBarber, setBestBarber] = useState('—');
  const [topChannel, setTopChannel] = useState('—');
  const [topService, setTopService] = useState('—');

  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [bookingStatusData, setBookingStatusData] = useState<any[]>([]);
  const [barberRevenueData, setBarberRevenueData] = useState<any[]>([]);
  const [channelData, setChannelData] = useState<any[]>([]);
  const [servicesData, setServicesData] = useState<any[]>([]);
  const [bookingHoursData, setBookingHoursData] = useState<any[]>([]);

  useEffect(() => {
    async function loadExcel() {
      try {
        const response = await fetch('/data/guntingmu_looker_dataset_1000.xlsx');
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });

        const bookingSheet = workbook.Sheets['Booking_Data'];
        const bookingData: BookingRow[] = XLSX.utils.sheet_to_json(bookingSheet);

        setAllBookingData(bookingData);
      } catch (error) {
        console.error('Error loading Excel file:', error);
        alert('Excel file failed to load. Check file path and filename.');
      } finally {
        setLoading(false);
      }
    }

    loadExcel();
  }, []);

  const filteredBookingData = useMemo(() => {
    return allBookingData.filter((row) => {
      const rowDate = parseExcelDate(row.Booking_Date);
      if (!rowDate) return false;

      const start = new Date(startDate);
      const end = new Date(endDate);

      start.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);

      return rowDate >= start && rowDate <= end;
    });
  }, [allBookingData, startDate, endDate]);

  useEffect(() => {
    if (!filteredBookingData.length) {
      setTotalRevenue(0);
      setTotalBookings(0);
      setAverageOrderValue(0);
      setRepeatCustomerRate(0);
      setNoShowRate(0);
      setBestBarber('—');
      setTopChannel('—');
      setTopService('—');
      setRevenueData([]);
      setBookingStatusData([]);
      setBarberRevenueData([]);
      setChannelData([]);
      setServicesData([]);
      setBookingHoursData([]);
      return;
    }

    const totalRevenueValue = filteredBookingData.reduce(
      (sum, row) => sum + Number(row.Revenue_Completed_Only || 0),
      0
    );

    const totalBookingsValue = filteredBookingData.reduce(
      (sum, row) => sum + Number(row.Booking_Count || 0),
      0
    );

    const completedBookings = filteredBookingData.reduce(
      (sum, row) => sum + Number(row.Completed_Flag || 0),
      0
    );

    const noShows = filteredBookingData.reduce(
      (sum, row) => sum + Number(row.No_Show_Flag || 0),
      0
    );

    const avgOrder =
      completedBookings > 0 ? totalRevenueValue / completedBookings : 0;

    const noShowPct =
      totalBookingsValue > 0 ? (noShows / totalBookingsValue) * 100 : 0;

    const completedOnly = filteredBookingData.filter(
      (row) => Number(row.Completed_Flag) === 1
    );

    const customerVisitMap: Record<string, number> = {};
    completedOnly.forEach((row) => {
      const customerId = row.Customer_ID;
      customerVisitMap[customerId] = (customerVisitMap[customerId] || 0) + 1;
    });

    const uniqueCompletedCustomers = Object.keys(customerVisitMap).length;
    const repeatCustomers = Object.values(customerVisitMap).filter(
      (count) => count >= 2
    ).length;

    const repeatRate =
      uniqueCompletedCustomers > 0
        ? (repeatCustomers / uniqueCompletedCustomers) * 100
        : 0;

    setTotalRevenue(totalRevenueValue);
    setTotalBookings(totalBookingsValue);
    setAverageOrderValue(avgOrder);
    setRepeatCustomerRate(repeatRate);
    setNoShowRate(noShowPct);

    const revenueByDateMap: Record<string, number> = {};
    filteredBookingData.forEach((row) => {
      const parsedDate = parseExcelDate(row.Booking_Date);
      if (!parsedDate) return;

      const date = parsedDate.toISOString().split('T')[0];
      const revenue = Number(row.Revenue_Completed_Only || 0);
      revenueByDateMap[date] = (revenueByDateMap[date] || 0) + revenue;
    });

    const revenueTrend = Object.entries(revenueByDateMap)
      .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
      .map(([date, revenue]) => ({ date, revenue }));

    setRevenueData(revenueTrend);

    const completed = filteredBookingData.reduce(
      (s, r) => s + Number(r.Completed_Flag || 0),
      0
    );
    const cancelled = filteredBookingData.reduce(
      (s, r) => s + Number(r.Cancelled_Flag || 0),
      0
    );
    const noShow = filteredBookingData.reduce(
      (s, r) => s + Number(r.No_Show_Flag || 0),
      0
    );

    setBookingStatusData([
      { name: 'Completed', value: completed, color: '#fb923c' },
      { name: 'Cancelled', value: cancelled, color: '#64748b' },
      { name: 'No-show', value: noShow, color: '#374151' },
    ]);

    const barberMap: Record<string, number> = {};
    filteredBookingData.forEach((row) => {
      const barber = row.Barber_Name || 'Unknown';
      barberMap[barber] =
        (barberMap[barber] || 0) + Number(row.Revenue_Completed_Only || 0);
    });

    const barberRevenue = Object.entries(barberMap)
      .map(([name, revenue]) => ({ name, revenue }))
      .sort((a, b) => b.revenue - a.revenue);

    setBarberRevenueData(barberRevenue);
    setBestBarber(barberRevenue.length ? barberRevenue[0].name : '—');

    const channelMap: Record<string, number> = {};
    filteredBookingData.forEach((row) => {
      const channel = row.Marketing_Channel || 'Other';
      channelMap[channel] =
        (channelMap[channel] || 0) + Number(row.Completed_Flag || 0);
    });

    const channelTotal = Object.values(channelMap).reduce((a, b) => a + b, 0);
    const colors = ['#fb923c', '#f97316', '#ea580c', '#64748b'];

    const channelChart = Object.entries(channelMap)
      .map(([name, value], index) => ({
        name,
        value: channelTotal > 0 ? Math.round((value / channelTotal) * 100) : 0,
        color: colors[index % colors.length],
      }))
      .sort((a, b) => b.value - a.value);

    setChannelData(channelChart);
    setTopChannel(channelChart.length ? channelChart[0].name : '—');

    const serviceMap: Record<string, number> = {};
    filteredBookingData.forEach((row) => {
      const service = row.Service_Type || 'Unknown';
      serviceMap[service] =
        (serviceMap[service] || 0) + Number(row.Completed_Flag || 0);
    });

    const serviceChart = Object.entries(serviceMap)
      .map(([name, bookings]) => ({ name, bookings }))
      .sort((a, b) => b.bookings - a.bookings);

    setServicesData(serviceChart);
    setTopService(serviceChart.length ? serviceChart[0].name : '—');

    const hourMap: Record<string, number> = {};
    filteredBookingData.forEach((row) => {
      const time = row.Booking_Time || 'Unknown';
      hourMap[time] = (hourMap[time] || 0) + Number(row.Booking_Count || 0);
    });

    const hourChart = Object.entries(hourMap)
      .map(([hour, bookings]) => ({ hour, bookings }))
      .sort((a, b) => a.hour.localeCompare(b.hour));

    setBookingHoursData(hourChart);
  }, [filteredBookingData]);

  const applyPresetRange = (days: number) => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days + 1);

    setStartDate(start.toISOString().split('T')[0]);
    setEndDate(end.toISOString().split('T')[0]);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="dark min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-gray-800 bg-[#111111] sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-white tracking-tight">GuntingMu BI Dashboard</h1>
            <p className="text-sm text-gray-400 mt-0.5">Business performance overview</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search metrics..."
                className="bg-[#1a1a1a] border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-300 placeholder-gray-600 w-64"
              />
            </div>

            <div className="flex items-center gap-3 bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-transparent text-sm text-gray-300 outline-none"
              />
              <span className="text-gray-500 text-sm">to</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-transparent text-sm text-gray-300 outline-none"
              />
            </div>

            <div className="flex items-center gap-3 bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="text-sm text-gray-200">Admin</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-8 py-8 space-y-8">
        <section>
          <div className="grid grid-cols-5 gap-6">
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-2">Total Revenue</p>
                  <p className="text-3xl text-white mb-2">
                    BND {totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </div>

            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-2">Total Bookings</p>
                  <p className="text-3xl text-white mb-2">{totalBookings}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </div>

            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-2">Average Order Value</p>
                  <p className="text-3xl text-white mb-2">BND {averageOrderValue.toFixed(2)}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </div>

            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-2">Repeat Customer Rate</p>
                  <p className="text-3xl text-white mb-2">{repeatCustomerRate.toFixed(1)}%</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </div>

            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-2">No-show Rate</p>
                  <p className="text-3xl text-white mb-2">{noShowRate.toFixed(1)}%</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-orange-500" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Best Performing Barber</p>
                  <p className="text-xl text-white mt-1">{bestBarber}</p>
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
                  <p className="text-xl text-white mt-1">{topChannel}</p>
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
                  <p className="text-xl text-white mt-1">{topService}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Revenue Trend</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fb923c" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#fb923c" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="date" stroke="#6b7280" tick={{ fill: '#9ca3af' }} />
                  <YAxis stroke="#6b7280" tick={{ fill: '#9ca3af' }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#fb923c"
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Booking Status</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={bookingStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                  >
                    {bookingStatusData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Revenue by Barber</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barberRevenueData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis type="number" stroke="#6b7280" tick={{ fill: '#9ca3af' }} />
                  <YAxis type="category" dataKey="name" stroke="#6b7280" tick={{ fill: '#9ca3af' }} />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#fb923c" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Customer Acquisition by Channel</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={channelData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                  >
                    {channelData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Top Services</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={servicesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#9ca3af' }} />
                  <YAxis stroke="#6b7280" tick={{ fill: '#9ca3af' }} />
                  <Tooltip />
                  <Bar dataKey="bookings" fill="#fb923c" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <h3 className="text-white">Busiest Booking Hours</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bookingHoursData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="hour" stroke="#6b7280" tick={{ fill: '#9ca3af' }} />
                  <YAxis stroke="#6b7280" tick={{ fill: '#9ca3af' }} />
                  <Tooltip />
                  <Bar dataKey="bookings" fill="#fb923c" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}