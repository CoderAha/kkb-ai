import type { Lang } from '@/lib/types'
import { tr, repo } from '@/lib/ui'

export function Policy({ section, lang }: { section: string; lang: Lang }) {
  const t = tr(lang)
  const text =
    section === 'privacy'
      ? t(
          'The directory stores theme and comparison choices in your browser. The standalone demo has no account database or analytics integration. A connected deployment may have its own privacy policy.',
          '主题和对比选择保存在浏览器中。独立演示版没有账户数据库或分析服务。接入后端的部署请查看运营方的隐私政策。',
          'テーマと比較の選択はブラウザに保存されます。単独のデモにはアカウントの保存や解析機能がありません。API 接続時は運営者の方針をご確認ください。',
        )
      : section === 'terms'
        ? t(
            'External services set their own prices and terms. Product names and marks belong to their owners. Verify the current terms before using a service.',
            '第三方服务独立制定价格和条款。产品名称与标识归各自权利人所有，请在使用前核实最新条款。',
            '外部サービスの料金や規約は各社が定めています。名称と商標は各権利者に帰属します。利用前に最新の条件をご確認ください。',
          )
        : t(
            'Explore the open-source KKB.ai frontend. Its catalog and guides are bundled with the source. The live directory is updated separately.',
            '这是 KKB.ai 的开源前端，目录与指南随代码一起发布。线上目录独立更新。',
            'KKB.ai のオープンソース版です。一覧とガイドはコードに同梱され、公式サイトは別途更新されます。',
          )
  return (
    <article className="prose">
      <p>{text}</p>
      <p>
        <a href="https://kkb.ai" rel="noopener noreferrer">
          KKB.ai ↗
        </a>{' '}
        ·{' '}
        <a href={repo} rel="noopener noreferrer">
          GitHub ↗
        </a>
      </p>
    </article>
  )
}
