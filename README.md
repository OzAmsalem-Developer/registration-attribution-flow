# Registration attribution flow

A small React app that remembers which marketing campaign brought a visitor and sends it when they sign up, even if they are redirected on the way. Modals open from URL params, so a guest who clicks a promo link signs up first and then returns to that promo.

```mermaid
flowchart LR
  A["Ad click<br/>/?promo=SAVE20<br/>&utm_source=google"] --> B["Capture<br/>campaign saved in<br/>localStorage"]
  B --> C["Redirect to /register<br/>original page is<br/>remembered"]
  C --> D["Sign-up<br/>campaign is sent,<br/>then cleared"]
  D --> E["Back to<br/>/?promo=SAVE20<br/>promo modal opens"]
```

![A guest opens an ad link, signs up, and returns to the promo. The account page shows the campaign that was sent.](docs/demo.gif)

## Run it

```bash
npm install
npm run dev                        # http://localhost:5173
npm test
npm run build && npm run preview   # http://localhost:4173
```

Needs Node 22.22.2+, 24.15+ or 26+. There is no real server: MSW mocks `POST /register`, also in the production build. Signing up with `fail@test.com` always fails.

## Try it

| Open | As a guest | Logged in |
|---|---|---|
| `/?promo=SAVE20&utm_source=google` | Sign up, then the promo opens | The promo opens, the campaign is ignored |
| `/account?invite=42` | Sign up, then the invite opens | The invite opens |
| `/?promo=SAVE20&invite=42` | Sign up, then the same as logged in | The invite opens, then the promo after you close it |
| `/?signup=1` | The registration page | "You already have an account", with a sign-out option |

The account page shows the campaign that was sent at sign-up.

## Key decisions

**Attribution**
- **Captured before React renders**, so no redirect can remove the params first.
- **The first campaign wins for 30 days.** After that, the next one replaces it and restarts the clock. The age is checked again on submit, so an expired campaign is never sent.
- **A visit without campaign params saves nothing.** It does not start the clock, so a direct visit cannot block a later campaign. The cost is that we don't know about that visit.
- **Cleared only after a successful sign-up.** "Clear" means removing the pending campaign from localStorage. The account page shows the copy returned by the mocked server.

**Modals**
- **The URL is the only source of truth.** Refresh, Back and shared links work with no state to sync, but every modal needs a URL param.
- **Only the top modal is shown**, which is the last one in the URL. You don't see the one below until you close it.
- **`?signup=1`** takes guests to the registration page and tells logged-in users they already have an account. On `/register?signup=1` there is no modal: both end up on `/account`, guests after signing up.

**After sign-up**
- **Users return to the page they came from**, or to `/account` if they opened `/register` directly. `signup` and the campaign params are removed from that URL.
- **The original page is kept in router state, not in the URL.** A link cannot change it, but it is lost if `/register` is opened in a new tab.
- **[One function](src/auth/redirects.ts) decides every redirect**, so the form and the route guard cannot conflict.

**Business rules are pure functions with unit tests** (attribution, modal params, redirects). Four more tests run the sign-up flow through the UI.

## Known limitations

- The first-touch rule drops later clicks. A visitor who clicks a Google ad on day 0 and a Facebook ad on day 20, then signs up on day 35, is sent with no campaign: the first one expired and the second was ignored. Storing every click (see below) would solve this.
- After opening two modals and closing both, Back can reopen the first. I accept this because the URL is the source of truth, and closing with `navigate(-1)` could leave the site on a cold load.
- Campaign params are ignored while someone is logged in, so they are lost if that person signs out and someone else registers. This only happens on a shared browser, and I prefer missing attribution over wrong attribution.
- Screen readers may not announce the toast while a modal is open, because MUI hides the rest of the page from them.

## Before production

- Keep the session on the server, in an HttpOnly cookie.
- Store every campaign click on the server as an event with an anonymous visitorId (first-party cookie). At sign-up, link it to the new userId, so each user keeps their own source even on a shared browser. This also survives Safari's storage limits, supports multi-touch attribution, and shows which campaigns bring existing users back.
- Validate promo codes on the server.
- Ask for tracking consent before saving campaign data.

## How I used AI

I used Claude throughout, to write the code and to challenge my decisions. I made the product and design decisions, approved a plan for each step, and went over the code before each commit.
