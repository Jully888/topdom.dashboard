export interface FunnelStage {
  id: string;
  name: string;
  sub: string;
  count: number;
  width: number;
  color: string;
  href: string;
  star?: boolean;
}

export const funnelStages: FunnelStage[] = [
  { id: 'audience', name: 'Аудитория соцсетей', sub: 'Контент', count: 48200, width: 100, color: 'linear-gradient(135deg,#5a9788,#7bb3a4)', href: '/dashboard/content' },
  { id: 'leads', name: 'Лиды / квал. лиды', sub: 'Маркетинг', count: 3840, width: 90, color: 'linear-gradient(135deg,#63a091,#83b8a9)', href: '/dashboard/content' },
  { id: 'avito', name: 'Авито', sub: 'Заявки с Авито', count: 1560, width: 80, color: 'linear-gradient(135deg,#6ca396,#8bbcae)', href: '/dashboard/avito' },
  { id: 'agents', name: 'Агенты и клиенты', sub: 'Партнёрская программа', count: 890, width: 71, color: 'linear-gradient(135deg,#74aa9c,#93c1b3)', href: '/dashboard/agents' },
  { id: 'cc', name: 'Назначенные встречи', sub: 'Контакт-центр', count: 487, width: 62, color: 'linear-gradient(135deg,#7cb1a3,#9bc7ba)', href: '/dashboard/call-center' },
  { id: 'meetings', name: 'Проведённые встречи', sub: 'Отдел продаж', count: 134, width: 54, color: 'linear-gradient(135deg,#84b8aa,#a3cec1)', href: '/dashboard/sales' },
  { id: 'projects', name: 'Проекты (ЭП)', sub: 'Архитектурный отдел', count: 68, width: 46, color: 'linear-gradient(135deg,#8cbfb1,#abd5c8)', href: '/dashboard/projects' },
  { id: 'deals', name: 'Сделки', sub: 'Продажи', count: 24, width: 39, color: 'linear-gradient(135deg,#94c6b8,#b3dccf)', href: '/dashboard/deals' },
  { id: 'construction', name: 'Активные стройки', sub: 'Снабжение', count: 18, width: 33, color: 'linear-gradient(135deg,#9ccdbf,#bbe3d6)', href: '/dashboard/construction' },
  { id: 'referral', name: 'Готовы рекомендовать', sub: 'Главная цель', count: 12, width: 28, color: 'linear-gradient(135deg,#e0a860,#eec084)', href: '/dashboard', star: true },
];

export interface Dept {
  slug: string;
  title: string;
  desc: string;
  metrics: { label: string; value: string; change: string }[];
  chart: number[];
}

export const departments: Record<string, Dept> = {
  content: {
    slug: 'content', title: 'Контент', desc: 'Аналитика соцсетей и каналов',
    chart: [45, 62, 55, 78, 70, 88, 82, 95, 90, 100],
    metrics: [
      { label: 'Всего подписчиков', value: '48.2K', change: '+8%' },
      { label: 'Охват за месяц', value: '312K', change: '+12%' },
      { label: 'Лиды из контента', value: '3 840', change: '+5%' },
      { label: 'Вовлечённость', value: '6.8%', change: '+0.3%' },
    ],
  },
  avito: {
    slug: 'avito', title: 'Авито', desc: 'Объявления на площадке Avito',
    chart: [30, 42, 38, 55, 60, 52, 68, 72, 80, 88],
    metrics: [
      { label: 'Активных объявлений', value: '24', change: '+2' },
      { label: 'Просмотры', value: '31.2K', change: '+18%' },
      { label: 'Обращения', value: '1 560', change: '+22%' },
      { label: 'Стоимость лида', value: '340 ₽', change: '-5%' },
    ],
  },
  agents: {
    slug: 'agents', title: 'Агенты', desc: 'Работа агентов и показы объектов',
    chart: [50, 55, 48, 62, 70, 65, 78, 82, 85, 90],
    metrics: [
      { label: 'Активных агентов', value: '18', change: '+1' },
      { label: 'Показов', value: '890', change: '+15%' },
      { label: 'Заявки от агентов', value: '340', change: '+8%' },
      { label: 'Показов на агента', value: '49', change: '+2%' },
    ],
  },
  'call-center': {
    slug: 'call-center', title: 'Контакт-центр', desc: 'Входящие звонки и работа операторов',
    chart: [40, 48, 52, 45, 60, 68, 62, 75, 80, 85],
    metrics: [
      { label: 'Входящих звонков', value: '487', change: '+8%' },
      { label: 'Среднее время', value: '4:23', change: '+12с' },
      { label: 'Операторов', value: '5', change: '—' },
      { label: 'Конверсия', value: '22%', change: '+3%' },
    ],
  },
  sales: {
    slug: 'sales', title: 'Встречи и ОП', desc: 'Встречи с клиентами и отдел продаж',
    chart: [35, 42, 50, 48, 58, 65, 70, 68, 78, 82],
    metrics: [
      { label: 'Проведено встреч', value: '134', change: '+8%' },
      { label: 'Менеджеров', value: '12', change: '—' },
      { label: 'Запланировано', value: '45', change: '+5%' },
      { label: 'Конверсия', value: '18%', change: '+2%' },
    ],
  },
  projects: {
    slug: 'projects', title: 'Проекты', desc: 'Проекты в разработке (ЭП)',
    chart: [55, 58, 62, 60, 68, 72, 70, 80, 85, 88],
    metrics: [
      { label: 'Всего проектов', value: '68', change: '+2' },
      { label: 'В работе', value: '41', change: '—' },
      { label: 'Завершено', value: '25', change: '+1' },
      { label: 'Просрочено', value: '2', change: '—' },
    ],
  },
  deals: {
    slug: 'deals', title: 'Сделки', desc: 'Заключённые сделки и платежи',
    chart: [30, 45, 40, 60, 55, 72, 68, 85, 82, 100],
    metrics: [
      { label: 'Заключено сделок', value: '24', change: '+3' },
      { label: 'Объём', value: '18.5 млн ₽', change: '+2.1 млн' },
      { label: 'Оплачено', value: '12.3 млн ₽', change: '+1.8 млн' },
      { label: 'Средний чек', value: '771K ₽', change: '+8%' },
    ],
  },
  construction: {
    slug: 'construction', title: 'Стройки', desc: 'Ведение строительства объектов',
    chart: [60, 62, 65, 68, 70, 72, 75, 78, 80, 82],
    metrics: [
      { label: 'Объектов в стройке', value: '18', change: '—' },
      { label: 'Средний прогресс', value: '68%', change: '+5%' },
      { label: 'В графике', value: '16', change: '—' },
      { label: 'Отставание', value: '2', change: '—' },
    ],
  },
};

export const deptOrder = ['content','avito','agents','call-center','sales','projects','deals','construction'];
