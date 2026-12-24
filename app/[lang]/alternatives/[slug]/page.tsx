import { ChoiceGuide, guideMeta, type Params } from '@/components/ChoiceGuide'
export async function generateMetadata({ params }: Params) {
  return guideMeta('alternatives', params)
}
export default async function Page({ params }: Params) {
  return <ChoiceGuide kind="alternatives" params={params} />
}
