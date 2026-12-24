import { ChoiceGuide, guideMeta, type Params } from '@/components/ChoiceGuide'
export async function generateMetadata({ params }: Params) {
  return guideMeta('vs', params)
}
export default async function Page({ params }: Params) {
  return <ChoiceGuide kind="vs" params={params} />
}
