import { matchPath } from 'react-router'
import { isAttributionParam } from '../attribution/attribution'
import { getOpenModals } from '../modals/modalParams'

type PageLocation = { pathname: string; search: string }

type Redirect = { to: PageLocation; state?: { from: PageLocation } }

// Router state is saved in the browser history, so its shape is not guaranteed.
function hasFrom(state: unknown): state is { from: PageLocation } {
  return (
    typeof state === 'object' &&
    state !== null &&
    'from' in state &&
    typeof state.from === 'object' &&
    state.from !== null &&
    'pathname' in state.from &&
    typeof state.from.pathname === 'string' &&
    'search' in state.from &&
    typeof state.from.search === 'string'
  )
}

function getReturnLocation(registerSearch: string, state: unknown): PageLocation {
  const { pathname, search } = hasFrom(state)
    ? state.from
    : { pathname: '/account', search: registerSearch }

  // Attribution params were already saved. Left in the URL, the same click
  // would be captured again after signing out and refreshing.
  const params = [...new URLSearchParams(search)].filter(
    ([name]) => name !== 'signup' && !isAttributionParam(name),
  )
  return { pathname, search: new URLSearchParams(params).toString() }
}

/** Returns where to send the user, or null when they may stay on this page. */
export function getRedirect(
  { pathname, search, state }: PageLocation & { state: unknown },
  isLoggedIn: boolean,
): Redirect | null {
  // matchPath and not ===, because the router also accepts /account/ and /Account.
  const isRegisterPage = matchPath('/register', pathname) !== null

  if (isLoggedIn) {
    return isRegisterPage ? { to: getReturnLocation(search, state) } : null
  }
  if (isRegisterPage) return null

  const needsUser =
    matchPath('/account', pathname) !== null ||
    getOpenModals(new URLSearchParams(search)).length > 0

  return needsUser
    ? { to: { pathname: '/register', search: '' }, state: { from: { pathname, search } } }
    : null
}
