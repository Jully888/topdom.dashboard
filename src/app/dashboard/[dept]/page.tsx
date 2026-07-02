import DeptView from '@/components/DeptView';
import { departments, deptOrder } from '@/lib/data';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return deptOrder.map((dept) => ({ dept }));
}

export default function DeptPage({ params }: { params: { dept: string } }) {
  const dept = departments[params.dept];
  if (!dept) notFound();
  return <DeptView dept={dept} />;
}
