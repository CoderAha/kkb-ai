import { locale, meta } from '@/lib/seo'
import { Hub } from '@/components/ChoiceGuide'
import { choicesText } from '@/lib/choice-labels'
type Props = { params: Promise<{ lang: string }> }
export async function generateMetadata({ params }: Props) {
  const l = locale((await params).lang),
    t = choicesText(l)
  return meta(l, '/alternatives', t.hub, t.intro)
}
export default async function Page({ params }: Props) {
  return <Hub lang={locale((await params).lang)} />
}
