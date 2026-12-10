import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
const styles = cva('inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50', {
  variants: { variant: { default: 'bg-brand text-white hover:bg-brand/90', outline: 'border border-line bg-white hover:bg-paper', destructive: 'bg-danger text-white' } },
  defaultVariants: { variant: 'default' },
})
export function Button({ className, variant, asChild, ...props }) {
  const C = asChild ? Slot : 'button'
  return <C className={cn(styles({ variant }), className)} {...props} />
}
