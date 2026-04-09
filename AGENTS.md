# Project Guidance

## User Preferences

- Rebuild is standalone React+TypeScript+Tailwind frontend with NO ICP/Internet Identity dependencies
- Auth is localStorage-based mock login — email/password form shows success toast and redirects to home
- Logout clears localStorage session
- All 71 products embedded in frontend data file — no backend calls
- Cart and wishlist persist via localStorage
- Preserve all existing design tokens: #faf7f1 background, #efe4d2 beige, #3b2a1f brown, #c6a15a gold, #1a1410 dark premium
- Playfair Display serif + Inter sans fonts
- New Arrivals and Collections sections use dark premium (#1a1410) theme
- All images served from public/assets/generated/ folder

## Verified Commands

**Frontend** (run from `src/frontend/`):

- **install**: `pnpm install --prefer-offline`
- **typecheck**: `pnpm typecheck`
- **lint fix**: `pnpm fix`
- **build**: `pnpm build`

**Backend** (run from `src/backend/`):

- **install**: `mops install`
- **typecheck**: `mops check --fix`
- **build**: `mops build`

**Backend and frontend integration** (run from root):

- **generate bindings**: `pnpm bindgen` This step is necessary to ensure the frontend can call the backend methods.

## Learnings

- useInternetIdentity from @caffeineai/core-infrastructure exposes login, clear, isLoginSuccess, identity — wrap in AuthContext to share across components without prop drilling
- mops.toml is protected and cannot be edited — caffeineai-* packages must be vendored directly under src/backend/ using relative import paths matching existing main.mo imports
- isAuthenticated check in Motoko must avoid calling getUserRole for unknown principals (which traps) — check map presence directly instead
- isLoggingIn state from useInternetIdentity is truthy briefly on cold load before II resolves — expected behaviour, shows '...' on login button momentarily
- Root cause of broken II login: deriving isLoggingIn from isLoginSuccess disabled the button before user clicked — fix is a local useState flag set only during active login attempt
- InternetIdentityProvider must be the outermost wrapper (wrapping QueryClientProvider) so II context is available inside AuthProvider which calls useQueryClient
- isAuthenticated must check identity.getPrincipal().isAnonymous() to exclude anonymous principals from the authenticated state
