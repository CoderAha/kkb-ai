import { GeistSans } from 'geist/font/sans'
import { locale, iso } from '@/lib/seo'
import Shell from '@/components/Shell'
import '../globals.css'
export const metadata = {
  icons: {
    icon: [
      { url: '/mark.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/touch.png',
  },
  verification: {
    google: process.env.GOOGLE_VERIFICATION,
    other: process.env.BAIDU_VERIFICATION
      ? { 'baidu-site-verification': process.env.BAIDU_VERIFICATION }
      : {},
  },
}
export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>
  children: React.ReactNode
}) {
  const lang = locale((await params).lang)
  return (
    <html lang={iso[lang]} className={GeistSans.className} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.kkbTheme==='dark')document.documentElement.dataset.theme='dark'}catch{}",
          }}
        />
      </head>
      <body>
        <Shell lang={lang}>{children}</Shell>
      </body>
    </html>
  )
}
