// 模拟数据

export interface User {
  id: string;
  nickname: string;
  wechatId: string;
  gender: '男' | '女' | '未知';
  phone: string;
  birthday: string;
  registeredDate: string;
  campus: string;
  role: '用户' | '摄影师';
}

export interface Application {
  id: string;
  nickname: string;
  wechatId: string;
  bio: string;
  specialties: string[];
  priceRange: string;
  portfolioImages: string[];
  submittedDate: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectReason?: string;
}

export interface DailyStats {
  date: string;
  activeUsers: number;
  newUsers: number;
}

// 生成最近30天的统计数据
export const generateDailyStats = (): DailyStats[] => {
  const stats: DailyStats[] = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    stats.push({
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      activeUsers: Math.floor(Math.random() * 500) + 300,
      newUsers: Math.floor(Math.random() * 50) + 10,
    });
  }
  
  return stats;
};

// 生成最近12个月的统计数据
export const generateMonthlyStats = (): DailyStats[] => {
  const stats: DailyStats[] = [];
  const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  
  for (let i = 11; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    stats.push({
      date: monthNames[date.getMonth()],
      activeUsers: Math.floor(Math.random() * 5000) + 3000,
      newUsers: Math.floor(Math.random() * 500) + 200,
    });
  }
  
  return stats;
};

// 模拟用户数据
export const mockUsers: User[] = [
  {
    id: '1',
    nickname: '小明同学',
    wechatId: 'xiaoming2024',
    gender: '男',
    phone: '13800138001',
    birthday: '2003-05-15',
    registeredDate: '2024-01-15',
    campus: '北校区',
    role: '用户',
  },
  {
    id: '2',
    nickname: '阳光少女',
    wechatId: 'sunny_girl',
    gender: '女',
    phone: '13800138002',
    birthday: '2004-08-20',
    registeredDate: '2024-02-20',
    campus: '南校区',
    role: '用户',
  },
  {
    id: '3',
    nickname: '时尚摄影师Amy',
    wechatId: 'amy_photo',
    gender: '女',
    phone: '13800138003',
    birthday: '1998-11-10',
    registeredDate: '2024-03-10',
    campus: '东校区',
    role: '摄影师',
  },
  {
    id: '4',
    nickname: '运动达人',
    wechatId: 'sports_king',
    gender: '男',
    phone: '13800138004',
    birthday: '2002-03-25',
    registeredDate: '2024-03-15',
    campus: '北校区',
    role: '用户',
  },
  {
    id: '5',
    nickname: '专业摄影Jack',
    wechatId: 'photo_jack',
    gender: '男',
    phone: '13800138005',
    birthday: '1999-12-08',
    registeredDate: '2024-03-18',
    campus: '西校区',
    role: '摄影师',
  },
];

// 模拟入驻申请数据
export const mockApplications: Application[] = [
  {
    id: '1',
    nickname: '时尚摄影师Amy',
    wechatId: 'amy_photo',
    bio: '5年摄影经验，擅长人像、写真、证件照拍摄。曾为多个校园活动担任摄影师，作品风格清新自然。',
    specialties: ['人像摄影', '写真拍摄', '证件照'],
    priceRange: '¥100-500/次',
    portfolioImages: [
      'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=400',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400',
    ],
    submittedDate: '2026-03-18',
    status: 'pending',
  },
  {
    id: '2',
    nickname: '小林化妆师',
    wechatId: 'makeup_lin',
    bio: '专业化妆师，擅长日常妆容、晚宴妆、新娘妆。持有国家级化妆师证书，用心为每位顾客打造专属造型。',
    specialties: ['日常妆', '晚宴妆', '新娘妆'],
    priceRange: '¥80-300/次',
    portfolioImages: [
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400',
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400',
    ],
    submittedDate: '2026-03-17',
    status: 'pending',
  },
  {
    id: '3',
    nickname: '运动健身教练Jack',
    wechatId: 'coach_jack',
    bio: '国家二级运动员，5年健身教学经验。擅长减脂塑形、增肌训练、体态矫正。一对一定制训练计划。',
    specialties: ['减脂塑形', '增肌训练', '体态矫正'],
    priceRange: '¥150-600/课时',
    portfolioImages: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400',
      'https://images.unsplash.com/photo-1fitness-gym-weights?w=400',
    ],
    submittedDate: '2026-03-16',
    status: 'approved',
  },
  {
    id: '4',
    nickname: '美甲师Lisa',
    wechatId: 'nails_lisa',
    bio: '日式美甲专业认证，擅长法式美甲、渐变美甲、手绘美甲。使用进口甲油胶，健康无害。',
    specialties: ['法式美甲', '渐变美甲', '手绘美甲'],
    priceRange: '¥50-200/次',
    portfolioImages: [
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400',
      'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400',
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400',
    ],
    submittedDate: '2026-03-15',
    status: 'rejected',
    rejectReason: '作品风格不符合平台要求',
  },
];