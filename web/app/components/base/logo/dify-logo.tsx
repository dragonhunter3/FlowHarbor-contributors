import type { VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@langgenius/dify-ui/cn'
import { cva } from 'class-variance-authority'
import { basePath } from '@/utils/var'

const difyLogoVariants = cva('block object-contain dark:brightness-0 dark:invert', {
  variants: {
    size: {
      small: 'h-4 w-[86px]',
      medium: 'h-5.5 w-[118px]',
      large: 'h-7 w-[150px]',
    },
  },
  defaultVariants: {
    size: 'medium',
  },
})

export type DifyLogoProps = Omit<
  ComponentProps<'img'>,
  'alt' | 'height' | 'size' | 'src' | 'width'
> &
  VariantProps<typeof difyLogoVariants> & {
    alt: string
  }

export function DifyLogo({ alt, className, size, ...props }: DifyLogoProps) {
  const classes = cn(difyLogoVariants({ size, className }))

  return (
    <img
      {...props}
      src={`${basePath}/logo/logo.svg`}
      width={118}
      height={22}
      className={classes}
      alt={alt}
    />
  )
}
