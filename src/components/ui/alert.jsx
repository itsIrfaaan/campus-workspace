import { cn } from '@/lib/utils'
export const Alert = ({ variant, className, ...p }) => (
  <div role="alert" className={cn('rounded-md border px-4 py-3 text-sm', variant === 'destructive' ? 'border-danger text-danger bg-red-50' : 'border-brand text-brand bg-emerald-50', className)} {...p} />
)
