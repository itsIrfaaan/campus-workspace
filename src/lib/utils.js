import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
export const cn = (...a) => twMerge(clsx(a))
export const isInstitutional = (email = '') => /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i.test(email.trim())
