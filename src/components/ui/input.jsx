import { cn } from '@/lib/utils'
const field = 'w-full rounded-md border border-line bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-brand'
export const Input = ({ className, ...p }) => <input className={cn(field, className)} {...p} />
export const Textarea = ({ className, ...p }) => <textarea className={cn(field, className)} {...p} />
