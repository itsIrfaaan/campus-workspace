import { cn } from '@/lib/utils'
export const Card = ({ className, ...p }) => <div className={cn('rounded-lg border border-line bg-white p-5', className)} {...p} />
