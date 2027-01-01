import { useId } from 'react'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots/client'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'

/** Compact folded ribbon, shared by the title bar and new conversation screen. */
export function OfficialBrandMark({ size }: SidebarBrandMarkOwnerProps) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0.15" y1="0" x2="0.8" y2="1">
          <stop stopColor="#71D7FF" />
          <stop offset=".44" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#148BE5" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="96" height="96" rx="26" fill={`url(#${id})`} />
      <path d="M19 72 26 28Q27 20 33 24L52 53 68 27Q74 19 76 29L82 72" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M33 24 52 53 68 27" stroke="#E5F8FF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="52" cy="73" r="6" fill="#FFFFFF" />
    </svg>
  )
}

/** Render a searchable text name alongside the mark. */
export function OfficialBrandName({ t }: PropsLocale<'common'>) {
  return <strong style={{ fontSize: 15, letterSpacing: '-0.03em' }}>{t('brand.localBuild')}</strong>
}
