import type { ButtonHTMLAttributes } from 'react'
import { classesBouton, type VarianteBouton } from './classes'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: VarianteBouton
}

export function Button({ variant = 'primary', type = 'button', className, ...props }: ButtonProps) {
  return <button type={type} className={classesBouton(variant, className)} {...props} />
}
