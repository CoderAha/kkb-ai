import { ArrowRight, ArrowUp } from 'lucide-react'
import { allText } from '@/lib/all-text'
import { locale, meta, tools, Schema, itemlist, contentDate, iso } from '@/lib/seo'
import { categories } from '@/lib/types'
import { names } from '@/lib/ui'
import s from './All.module.css'

type Props = { params: Promise<{ lang: string }> }
const path = '/all'

export async function generateMetadata({ params }: Props) {
  const lang = locale((await params).lang)
  const t = allText[lang]
  return meta(lang, path, t.title, t.intro, true, false, contentDate(await tools()))
}

export default async function All({ params }: Props) {
  const lang = locale((await params).lang)
  const t = allText[lang]
  const labels = names(lang)
  const all = await tools()
  const order = new Intl.Collator(iso[lang], { sensitivity: 'base', numeric: true })
  const groups = categories
    .map((category) => ({
      category,
      items: all
        .filter((tool) => tool.category === category)
        .sort((a, b) => order.compare(a.name, b.name) || a.slug.localeCompare(b.slug)),
    }))
    .filter(({ items }) => items.length > 0)

  return (
    <main className="wrap inside" id="top">
      <Schema
        lang={lang}
        path={path}
        trail={[[t.title, path]]}
        data={{
          '@type': 'CollectionPage',
          name: t.title,
          description: t.intro,
          mainEntity: itemlist(
            lang,
            groups.flatMap(({ items }) => items),
          ),
          dateModified: contentDate(all),
        }}
      />
      <div className="pagehead">
        <h1 className={s.title}>
          {t.title} <span>{all.length.toLocaleString(iso[lang])}</span>
        </h1>
        <p>{t.intro}</p>
      </div>
      <nav className={s.jump} aria-label={labels.categories}>
        {groups.map(({ category, items }) => (
          <a key={category} href={'#' + category}>
            {labels.cat[category]} <span>{items.length}</span>
          </a>
        ))}
      </nav>
      {groups.map(({ category, items }) => (
        <section key={category} id={category} aria-labelledby={category + '-title'} className={s.group}>
          <div className={s.heading}>
            <h2 id={category + '-title'}>
              <a href={'/' + lang + '/categories/' + category}>
                {labels.cat[category]} <ArrowRight size={18} aria-hidden />
              </a>
            </h2>
            <a href="#top">
              {t.top} <ArrowUp size={15} aria-hidden />
            </a>
          </div>
          <ul>
            {items.map(({ slug, name }) => (
              <li key={slug}>
                <a href={'/' + lang + '/tools/' + slug}>{name}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
