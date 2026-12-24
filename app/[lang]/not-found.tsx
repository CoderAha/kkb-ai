'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { langs } from '@/lib/types'
import { tr } from '@/lib/ui'
export default function NotFound() {
  const path = usePathname()
  const lang = langs.find((l) => l === path.split('/')[1]) ?? 'en'
  return (
    <main className="empty">
      <h1>404</h1>
      <p>{tr(lang)('Page not found', '页面未找到', 'ページが見つかりません')}</p>
      <Link className="yellow" href={'/' + lang}>
        ↩ KKB.ai
      </Link>
    </main>
  )
}
