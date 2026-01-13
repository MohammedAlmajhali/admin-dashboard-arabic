import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ShoppingBag, 
  Users, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  CheckCircle2,
  XCircle,
  Package
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'السبت', orders: 40, revenue: 2400 },
  { name: 'الأحد', orders: 30, revenue: 1398 },
  { name: 'الاثنين', orders: 20, revenue: 9800 },
  { name: 'الثلاثاء', orders: 27, revenue: 3908 },
  { name: 'الأربعاء', orders: 18, revenue: 4800 },
  { name: 'الخميس', orders: 23, revenue: 3800 },
  { name: 'الجمعة', orders: 34, revenue: 4300 },
];

const recentOrders = [
  { id: 'ORD-001', customer: 'أحمد محمد', amount: '250 ر.س', status: 'pending', date: 'منذ 5 دقائق' },
  { id: 'ORD-002', customer: 'سارة علي', amount: '120 ر.س', status: 'completed', date: 'منذ 15 دقيقة' },
  { id: 'ORD-003', customer: 'خالد عمر', amount: '450 ر.س', status: 'processing', date: 'منذ 30 دقيقة' },
  { id: 'ORD-004', customer: 'منى سعيد', amount: '80 ر.س', status: 'cancelled', date: 'منذ ساعة' },
];

const StatCard = ({ title, value, trend, icon: Icon, trendUp }: any) => (
  <Card className="hover:shadow-md transition-shadow duration-200 border-none bg-card/50 backdrop-blur-sm">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
        <Icon className="h-4 w-4 text-primary" />
      </div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className={`text-xs flex items-center mt-1 ${trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
        {trendUp ? <ArrowUpRight className="h-3 w-3 ml-1" /> : <ArrowDownRight className="h-3 w-3 ml-1" />}
        {trend}
      </p>
    </CardContent>
  </Card>
);

export default function Home() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-primary">لوحة المعلومات</h2>
            <p className="text-muted-foreground mt-1">نظرة عامة على أداء المتجر اليوم</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            تحميل تقرير
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard 
            title="إجمالي المبيعات" 
            value="45,231.89 ر.س" 
            trend="+20.1% من الشهر الماضي" 
            icon={DollarSign}
            trendUp={true}
          />
          <StatCard 
            title="الطلبات الجديدة" 
            value="+2350" 
            trend="+180.1% من الشهر الماضي" 
            icon={ShoppingBag}
            trendUp={true}
          />
          <StatCard 
            title="العملاء النشطين" 
            value="+12,234" 
            trend="+19% من الشهر الماضي" 
            icon={Users}
            trendUp={true}
          />
          <StatCard 
            title="معدل التحويل" 
            value="3.2%" 
            trend="-4% من الشهر الماضي" 
            icon={TrendingUp}
            trendUp={false}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4 border-none shadow-sm">
            <CardHeader>
              <CardTitle>نظرة عامة على الإيرادات</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                    <XAxis 
                      dataKey="name" 
                      stroke="var(--muted-foreground)" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="var(--muted-foreground)" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `${value} ر.س`} 
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--popover)', 
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius)'
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="var(--primary)" 
                      fillOpacity={1} 
                      fill="url(#colorRevenue)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-3 border-none shadow-sm">
            <CardHeader>
              <CardTitle>أحدث الطلبات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`h-9 w-9 rounded-full flex items-center justify-center
                        ${order.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : 
                          order.status === 'pending' ? 'bg-amber-100 text-amber-600' :
                          order.status === 'processing' ? 'bg-blue-100 text-blue-600' :
                          'bg-rose-100 text-rose-600'
                        }`}>
                        {order.status === 'completed' ? <CheckCircle2 className="h-5 w-5" /> :
                         order.status === 'pending' ? <Clock className="h-5 w-5" /> :
                         order.status === 'processing' ? <Package className="h-5 w-5" /> :
                         <XCircle className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium leading-none">{order.customer}</p>
                        <p className="text-xs text-muted-foreground mt-1">{order.id}</p>
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium">{order.amount}</p>
                      <p className="text-xs text-muted-foreground mt-1">{order.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
