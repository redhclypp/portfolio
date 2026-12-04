export function orderItems<T extends { id: string }>(items: T[], serializedOrder?: string | null): T[] {
  if (!serializedOrder) return items

  let orderedIds: unknown
  try {
    orderedIds = JSON.parse(serializedOrder)
  } catch {
    return items
  }

  if (!Array.isArray(orderedIds) || !orderedIds.every((id): id is string => typeof id === 'string')) return items

  const positions = new Map<string, number>()
  orderedIds.forEach((id, index) => positions.set(id, index))
  return [...items].sort((a, b) => {
    const positionA = positions.get(a.id) ?? Number.MAX_SAFE_INTEGER
    const positionB = positions.get(b.id) ?? Number.MAX_SAFE_INTEGER
    return positionA - positionB
  })
}

export function moveItem<T extends { id: string }>(items: T[], sourceId: string, targetId: string): T[] {
  if (sourceId === targetId) return items

  const next = [...items]
  const sourceIndex = next.findIndex(item => item.id === sourceId)
  const targetIndex = next.findIndex(item => item.id === targetId)
  if (sourceIndex < 0 || targetIndex < 0) return items

  const [movedItem] = next.splice(sourceIndex, 1)
  const insertIndex = next.findIndex(item => item.id === targetId)
  next.splice(insertIndex, 0, movedItem)
  return next
}
