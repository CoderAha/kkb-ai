import { catalog } from '../catalog'
import type { Tool } from '../types'

// The editorial snapshot never contacts a database. Replace this adapter with a public feed if needed.
export async function getTools(): Promise<Tool[]> {
  return catalog
}
