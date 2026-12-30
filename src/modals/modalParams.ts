// Each modal type is also the name of its URL param.
export type Modal =
  | { type: 'welcome' }
  | { type: 'promo'; params: { code: string } }
  | { type: 'invite'; params: { friendId: string } }
  | { type: 'signup' }

export type ModalType = Modal['type']

function parseModal(name: string, value: string): Modal | null {
  switch (name) {
    case 'welcome':
    case 'signup':
      return value === '1' ? { type: name } : null
    case 'promo':
      return value ? { type: name, params: { code: value } } : null
    case 'invite':
      return value ? { type: name, params: { friendId: value } } : null
    default:
      return null
  }
}

function toParamValue(modal: Modal): string {
  switch (modal.type) {
    case 'promo':
      return modal.params.code
    case 'invite':
      return modal.params.friendId
    default:
      return '1'
  }
}

/** Returns the open modals in URL order. The last one is on top. */
export function getOpenModals(searchParams: URLSearchParams): Modal[] {
  const modals: Modal[] = []
  for (const [name, value] of searchParams) {
    const modal = parseModal(name, value)
    if (modal && !modals.some(({ type }) => type === modal.type)) {
      modals.push(modal)
    }
  }
  return modals
}

export function withoutModal(searchParams: URLSearchParams, type: ModalType): URLSearchParams {
  const next = new URLSearchParams(searchParams)
  next.delete(type)
  return next
}

export function withModal(searchParams: URLSearchParams, modal: Modal): URLSearchParams {
  // Removing it first moves an already open modal to the end, which is the top.
  const next = withoutModal(searchParams, modal.type)
  next.append(modal.type, toParamValue(modal))
  return next
}
