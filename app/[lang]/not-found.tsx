import Link from 'next/link'
export default function NotFound() {
  return (
    <main className="empty">
      <h1>404</h1>
      <p>Page not found · 页面未找到 · ページが見つかりません</p>
      <Link className="yellow" href="/">
        ↩ KKB.ai
      </Link>
    </main>
  )
}
