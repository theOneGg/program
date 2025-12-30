# API Contract Checklist (frontend ↔ backend)

This checklist maps frontend call sites to the OpenAPI draft (`shared/openapi.yaml`) and notes mismatches or action items.

Format:
- Endpoint: HTTP METHOD PATH
  - Frontend callers: file locations / functions
  - OpenAPI: reference (path in shared/openapi.yaml)
  - Status: OK | MISMATCH
  - Action: suggested fix

---

- Endpoint: POST /api/auth/login
  - Frontend callers:
    - `frontend/src/services/modules/auth.ts` -> `authApi.login`
    - `frontend/src/store/modules/user.ts` -> `loginUser`
  - OpenAPI: `#/paths/~1api~1auth~1login/post`
  - Status: OK
  - Action: none

- Endpoint: POST /api/auth/register
  - Frontend callers:
    - `frontend/src/services/modules/auth.ts` -> `authApi.register`
  - OpenAPI: `#/paths/~1api~1auth~1register/post`
  - Status: OK
  - Action: none

- Endpoint: POST /api/auth/logout
  - Frontend callers:
    - `frontend/src/services/modules/auth.ts` -> `authApi.logout`
  - OpenAPI: `#/paths/~1api~1auth~1logout/post`
  - Status: OK
  - Action: none

- Endpoint: GET /api/user/profile
  - Frontend callers:
    - `frontend/src/services/api.ts` -> `api.user.getProfile`
  - OpenAPI: `#/paths/~1api~1user~1profile/get`
  - Status: OK
  - Action: none

- Endpoint: PUT /api/user/update
  - Frontend callers:
    - `frontend/src/services/api.ts` -> `api.user.updateProfile`
  - OpenAPI: `#/paths/~1api~1user~1update/put`
  - Status: OK
  - Action: none

- Endpoint: GET /api/products
  - Frontend callers:
    - `frontend/src/services/api.ts` -> `api.product.getList`
    - `frontend/src/store/modules/product.ts` -> `fetchProducts`
  - OpenAPI: `#/paths/~1api~1products/get`
  - Status: OK
  - Action: none

- Endpoint: GET /api/products/{id}
  - Frontend callers:
    - `frontend/src/services/api.ts` -> `api.product.getDetail`
  - OpenAPI: `#/paths/~1api~1products~1{id}/get`
  - Status: OK
  - Action: none

- Endpoint: GET /api/products/search
  - Frontend callers:
    - `frontend/src/services/api.ts` -> `api.product.search`
  - OpenAPI: `#/paths/~1api~1products~1search/get`
  - Status: OK
  - Action: none

- Endpoint: POST /api/orders
  - Frontend callers:
    - `frontend/src/services/modules/order.ts` -> `orderApi.create`
  - OpenAPI: `#/paths/~1api~1orders/post`
  - Status: OK
  - Action: none

- Endpoint: GET /api/orders
  - Frontend callers:
    - `frontend/src/services/modules/order.ts` -> `orderApi.getList`
  - OpenAPI: `#/paths/~1api~1orders/get`
  - Status: OK
  - Action: none

- Endpoint: GET /api/orders/{id}
  - Frontend callers:
    - `frontend/src/services/modules/order.ts` -> `orderApi.getDetail`
  - OpenAPI: `#/paths/~1api~1orders~1{id}/get`
  - Status: OK
  - Action: none

- Endpoint: PATCH /orders/{orderId}/status
  - Frontend callers:
    - `frontend/src/store/modules/order.ts` -> `request.patch('/orders/${orderId}/status', { status })`
  - OpenAPI: N/A (not in `shared/openapi.yaml`)
  - Status: MISMATCH
  - Action:
    - Suggestion A: Add `/api/orders/{orderId}/status` PATCH to backend (preferred: same `/api` prefix) and to OpenAPI.
    - Suggestion B: Update frontend to call `/api/orders/{orderId}/status`.

- Endpoint: POST /payments
  - Frontend callers:
    - `frontend/src/services/payment.ts` -> `paymentService.create` (calls `/payments`)
  - OpenAPI: `#/paths/~1payments/post` (note: OpenAPI currently documents `/payments` without `/api` prefix)
  - Status: MISMATCH (inconsistent prefixing across codebase)
  - Action:
    - Normalize paths: prefer `/api/payments` for consistency with other endpoints OR add a backend route to accept both `/payments` and `/api/payments`.
    - Update OpenAPI accordingly.

- Endpoint: GET /payments/{paymentNo}/status
  - Frontend callers:
    - `frontend/src/services/payment.ts` -> `paymentService.getStatus`
  - OpenAPI: `#/paths/~1payments~1{paymentNo}~1status/get`
  - Status: OK if backend exposes same path; recommend `/api/payments/...` for consistency.
  - Action: unify prefix.

## Auth / Headers / Behavior notes
- Frontend axios/request setup adds `Authorization: Bearer <token>` from `localStorage`. Ensure backend accepts Bearer token (JWT) in `Authorization` header for protected routes (orders, user profile).
- Error handling behavior: 401 triggers redirect to `/login` in frontend. Backend should return proper 401/403 status codes and JSON errors.

## Next recommended actions (priority)
1. Unify payment endpoint prefix (either update frontend to `/api/payments` or add backend alias).  
2. Add `/api/orders/{orderId}/status` PATCH to OpenAPI and backend or update frontend to call `/api/orders/...` with correct path.  
3. Confirm that backend accepts `Authorization: Bearer` JWT and document security scheme in `shared/openapi.yaml` (securitySchemes -> bearerAuth).  
4. After changes, run integration smoke tests for auth -> create order -> payment flow.

## Where this file lives
- `shared/api-contract-checklist.md` — review, suggest edits, then we can auto-generate client/server stubs or tests from `shared/openapi.yaml`.


