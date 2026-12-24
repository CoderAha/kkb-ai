import { langs, type Lang } from '../types'
import { audio } from './audio'
import { image } from './image'
import { video } from './video'
import type { Model, Entry, Kind } from './types'
import { brand } from './icons'

// Round-robin keeps each medium visible above the fold without inventing a universal score.
const groups = { image, video, audio }
const lists = Object.values(groups)
export const models: Model[] = Array.from({ length: Math.max(...lists.map((list) => list.length)) }, (_, i) =>
  lists.flatMap((list) => list.slice(i, i + 1)),
).flat()

export const counts = { all: models.length, image: image.length, video: video.length, audio: audio.length }

export function entries(lang: Lang, kind?: Kind): Entry[] {
  const i = langs.indexOf(lang)
  return (kind ? groups[kind] : models).map(({ copy, ...row }) => ({
    ...row,
    icon: brand(row.maker, row.name),
    summary: copy[i],
  }))
}
