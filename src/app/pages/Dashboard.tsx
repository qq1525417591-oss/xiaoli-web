import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, UserPlus, Activity, TrendingUp } from 'lucide-react';
import { generateDailyStats, generateMonthlyStats } from '../data/mockData';

export function Dashboard() {
  const [dailyStats] = useState(generateDailyStats());
  const [monthlyStats] = useState(generateMonthlyStats());

  // 计算今日数据
  const todayActiveUsers = dailyStats[dailyStats.length - 1]?.activeUsers || 0;
  const todayNewUsers = dailyStats[dailyStats.length - 1]?.newUsers || 0;
  const yesterdayActiveUsers = dailyStats[dailyStats.length - 2]?.activeUsers || 0;
  const activeUsersGrowth = yesterdayActiveUsers > 0 
    ? (((todayActiveUsers - yesterdayActiveUsers) / yesterdayActiveUsers) * 100).toFixed(1)
    : '0';

  // 计算本月累计新增
  const thisMonthNewUsers = monthlyStats[monthlyStats.length - 1]?.newUsers || 0;

  const statCards = [
    {
      title: '今日活跃用户',
      value: todayActiveUsers.toLocaleString(),
      icon: Activity,
      description: `较昨日 ${Number(activeUsersGrowth) >= 0 ? '+' : ''}${activeUsersGrowth}%`,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: '今日新增用户',
      value: todayNewUsers.toLocaleString(),
      icon: UserPlus,
      description: '今日新入驻',
      iconColor: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: '本月新增用户',
      value: thisMonthNewUsers.toLocaleString(),
      icon: TrendingUp,
      description: '月度累计',
      iconColor: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: '总用户数',
      value: '12,458',
      icon: Users,
      description: '平台累计用户',
      iconColor: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">数据监控</h1>
        <p className="text-gray-500 mt-1">实时查看校里运营数据</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <div className={`${stat.bgColor} p-2 rounded-lg`}>
                  <Icon className={`h-4 w-4 ${stat.iconColor}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{stat.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 图表区域 */}
      <Tabs defaultValue="daily" className="space-y-4">
        <TabsList>
          <TabsTrigger value="daily">日活跃量</TabsTrigger>
          <TabsTrigger value="monthly">月活跃量</TabsTrigger>
          <TabsTrigger value="new-users">新增用户</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>日活跃用户趋势</CardTitle>
              <CardDescription>最近30天的日活跃用户数据</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={dailyStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    key="daily-active-users"
                    type="monotone" 
                    dataKey="activeUsers" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="活跃用户"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monthly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>月活跃用户趋势</CardTitle>
              <CardDescription>最近12个月的月活跃用户数据</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={monthlyStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar key="monthly-active-users" dataKey="activeUsers" fill="#8b5cf6" name="活跃用户" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="new-users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>新增用户趋势</CardTitle>
              <CardDescription>每日新入驻用户统计</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={dailyStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    key="daily-new-users"
                    type="monotone" 
                    dataKey="newUsers" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="新增用户"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}