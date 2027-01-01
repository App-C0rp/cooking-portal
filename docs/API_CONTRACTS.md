# Orange Foodies API contracts

## Table of contents

- [API overview](#api-overview)
- [Authentication and headers](#authentication-and-headers)
- [Home](#home)
- [Recipe filters](#recipe-filters)
- [Recipes](#recipes)
- [Favourites](#favourites)
- [Authentication endpoints](#authentication-endpoints)
- [Shared and reusable TypeScript types](#shared-and-reusable-typescript-types)
- [Error response contracts](#error-response-contracts)
- [Documentation gaps and backend questions](#documentation-gaps-and-backend-questions)
- [Source and verification](#source-and-verification)

## API overview

| Item                 | Contract                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------ |
| API                  | Orange Foodies API                                                                                           |
| Base URL             | `http://5.222.7.81.nip.io/api/v1`                                                                            |
| Route version        | `v1`; no other version is listed                                                                             |
| API document version | `0.0.1` (`info.version`)                                                                                     |
| OpenAPI version      | `3.1.2`                                                                                                      |
| Scope                | 16 operations across 15 paths: Home (2), Recipe filters (3), Recipes (2), Favourites (3), Authentication (6) |
| Media types          | All documented request and response bodies use `application/json`. No other media type is listed.            |

Paths below are relative to the base URL. This is a snapshot of the published contract, not a claim about responses observed at runtime. **Not documented** means the source does not specify the contract; it does not mean the server rejects the input or cannot return the response. Unless a constraint, example, or default is shown, it is not documented. No response headers or explicit request/response body examples are specified; the supplied examples are query parameters. The Arabic message constants below come from response schemas, not example payloads.

## Authentication and headers

| Header                                     | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Authorization: Bearer <token>`            | Required for all Favourites operations, `GET /auth/me` and `POST /auth/sign-out`. These inherit the global HTTP bearer scheme (`http`). No token format, role or scope requirement is documented.                                                                                                                                                                                                                                                                    |
| `Authorization: Bearer <token>` (optional) | The seven public Home, Recipe filters, and Recipes operations declare `security: []`; the overview recommends sending the token with public requests so recipe `is_favorite` is personalized. Register and sign-in also declare `security: []`, but their summaries instruct callers to pass the guest token to retain or merge the guest's saved items. Guest creation and OTP do not require authentication; a reason to send a token to either is not documented. |
| `Accept-Language`                          | Documented for all 16 operations; optional in the parameter schema, recommended on every request by the overview. String, enum `ar\|en`, default `ar`. Responses return each text in one language. Missing or unsupported language falls back to Arabic; missing translations also fall back to Arabic.                                                                                                                                                              |
| `Content-Type: application/json`           | Use for the required JSON bodies on OTP, register and sign-in. The header is not declared as a separate parameter.                                                                                                                                                                                                                                                                                                                                                   |
| Other headers                              | Not documented. The specification does not define a cookie or CSRF authentication scheme for frontend clients.                                                                                                                                                                                                                                                                                                                                                       |

Guest creation, registration and sign-in are described as returning a bearer token. Registration or sign-in with a guest token replaces it with the returned token. The shared `UserResource` does **not** require the `token` key, even on issuance routes; see the [backend questions](#documentation-gaps-and-backend-questions).

## Home

### GET /ramadan

- **Operation:** `ramadan.show`. Returns the Ramadan card (`is_ramadan`, `day`, `upcoming_meal`, `upcoming_meal_at`). A separate operation summary, calculation rules, and behavior outside Ramadan are not documented.
- **Auth and headers:** Public; see [common headers](#authentication-and-headers).
- **Request:** No documented path/query parameters or body. No pagination, filtering or sorting is documented.
- **Responses:** `200` — `DataResponse<RamadanCardResource>`. No error status is documented.

### GET /carousel

- **Operation:** `carousel.show`. Returns published recipe cards in the active carousel for today's Cairo date, in admin order. The list is empty when no carousel is active.
- **Auth and headers:** Public; see [common headers](#authentication-and-headers).
- **Request:** No documented path/query parameters or body. No pagination, filters or client-defined sorting are documented.
- **Responses:** `200` — `DataResponse<RecipeResource[]>`. No error status is documented.

## Recipe filters

### GET /dish-types

- **Operation:** `dish-types.index`. Lists every dish type in admin order for Explore tiles. Use its `id` in the recipe list's `dish_type` filter.
- **Auth and headers:** Public; see [common headers](#authentication-and-headers).
- **Request:** No documented path/query parameters or body. Explicitly not paginated; no client filters or sorting are documented.
- **Responses:** `200` — `DataResponse<DishTypeListItem[]>`. Each item requires the `image` key; its value can be null. No error status is documented.

### GET /meals

- **Operation:** `meals.index`. Lists every meal in admin order. Its `slug` is the value for the recipe list's `meal` filter.
- **Auth and headers:** Public; see [common headers](#authentication-and-headers).
- **Request:** No documented path/query parameters or body. Explicitly not paginated; no client filters or sorting are documented.
- **Responses:** `200` — `DataResponse<MealListItem[]>`. Each item requires the `image` key; its value can be null. No error status is documented.

### GET /tags

- **Operation:** `tags.index`. Lists all recipe tags, oldest first. Their `slug` values can be used in the recipe list's `tags` filter.
- **Auth and headers:** Public; see [common headers](#authentication-and-headers).
- **Request:** No documented path/query parameters or body. Explicitly not paginated; no client filters or sorting are documented.
- **Responses:** `200` — `DataResponse<TagResource[]>`. No error status is documented.

## Recipes

### GET /recipes

- **Operation:** `recipes.index`. Lists published recipe cards, newest first by default. An unknown filter value returns an empty list.
- **Auth and headers:** Public; see [common headers](#authentication-and-headers) for optional bearer personalization.
- **Request:** No path parameters or body are documented. See `RecipesQuery` and the query table below.
- **Responses:** `200` — `PaginatedRecipesResponse`. No error status is documented.

| Query parameter (all optional) | Type    | Documented behavior and examples                                                                                                                                                                                                                                                                                                    |
| ------------------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tags`                         | string  | Comma-separated slugs, e.g. `lina,quick-meals`. The description also allows bracket-array input (`tags[]`). Matches any supplied slug.                                                                                                                                                                                              |
| `meal`                         | string  | A meal slug, e.g. `iftar`.                                                                                                                                                                                                                                                                                                          |
| `upcoming_meal`                | boolean | Restricts to the next Ramadan meal: iftar from Fajr to Maghrib (Cairo time), suhoor otherwise.                                                                                                                                                                                                                                      |
| `dish_type`                    | integer | A dish type ID from `GET /dish-types`.                                                                                                                                                                                                                                                                                              |
| `search`                       | string  | Case-insensitive title or ingredient match in any language. Ignored below 2 characters; this is not declared as a validation failure. Example: `عدس`.                                                                                                                                                                               |
| `quick`                        | boolean | Restricts to recipes with cook time of at most 20 minutes.                                                                                                                                                                                                                                                                          |
| `has_video`                    | boolean | Restricts to recipes with a video.                                                                                                                                                                                                                                                                                                  |
| `featured`                     | boolean | Restricts to featured recipes. Documented reels request query: `featured=1&has_video=1&per_page=2`.                                                                                                                                                                                                                                 |
| `per_page`                     | integer | Default 15. The description says at most 150; there is no schema maximum or request minimum. Out-of-range handling is not documented.                                                                                                                                                                                               |
| `sort`                         | object  | Default ordering is newest first. Description lists `sort[published_at][type]` and `sort[cook_minutes][type]`, with `asc` or `desc`. The example object is `{"cook_minutes":{"type":"asc"}}`, corresponding to `sort[cook_minutes][type]=asc`. The source specifies `x-deepObject-style: qs`, but no formal nested property schema. |

The response includes `meta.current_page`, `meta.last_page`, `meta.per_page` and `meta.total`. The spec does not declare a `page` query parameter, a cursor or a pagination links object. Which boolean encodings are accepted beyond the reels example, and how multiple sort keys are handled, are not documented.

### GET /recipes/{recipe}

- **Operation:** `recipes.show`. Returns a single recipe resource. Detail-specific visibility rules are not documented.
- **Auth and headers:** Public; see [common headers](#authentication-and-headers) for optional bearer personalization.
- **Request:** `recipe` is a required integer path parameter (the recipe ID; see `RecipePathParams`). No query parameters or body are documented. No pagination, filtering or sorting applies to the documented contract.
- **Responses:** `200` — `DataResponse<RecipeDetailResource>`, which requires `image`, `dish_type`, `meals`, `tags` and `ingredients` in addition to the base keys. `image` remains nullable; `steps` and `video` are still optional. `404` — [ModelNotFoundException](#error-response-contracts).

## Favourites

### GET /favorites

- **Operation:** `favorites.index`. Lists the current user's favourite recipe cards, most recently added first. No longer published recipes are excluded.
- **Auth and headers:** Bearer required; see [common headers](#authentication-and-headers). The collection belongs to the token's user.
- **Request:** No path parameters or body are documented. Explicit query parameters (see `FavoritesQuery`):

  | Query parameter | Type             | Documented behavior                                                                                 |
  | --------------- | ---------------- | --------------------------------------------------------------------------------------------------- |
  | `has_video`     | optional boolean | Restricts to recipes with a video; no default is specified.                                         |
  | `per_page`      | optional integer | Default 15; at most 150 per the description, not a schema maximum. No request minimum is specified. |

  The summary says it takes the filters of `GET /recipes`, but the operation only declares the two parameters above. The additional filter names, sorting controls and a page selector are not confirmed by this operation's schema.

- **Responses:** `200` — `PaginatedRecipesResponse`. `401` — [AuthenticationException](#error-response-contracts).

### PUT /favorites/{recipe}

- **Operation:** `favorites.update`. Adds the recipe to the current user's favourites. Re-adding it makes no change.
- **Auth and headers:** Bearer required; see [common headers](#authentication-and-headers).
- **Request:** `recipe` is a required integer path parameter (recipe ID; see `RecipePathParams`). No query parameters or body are documented.
- **Responses:** `200` — `AddFavoriteResponse`, a [multi-shape success body](#multi-shape-success-responses); its Arabic message constant is `تمت إضافة الوصفة إلى المفضلة.`. `401` — [AuthenticationException](#error-response-contracts). `404` — [ModelNotFoundException](#error-response-contracts).

### DELETE /favorites/{recipe}

- **Operation:** `favorites.destroy`. Removes the recipe from the current user's favourites. If it is not in the list, there is no change.
- **Auth and headers:** Bearer required; see [common headers](#authentication-and-headers).
- **Request:** `recipe` is a required integer path parameter (recipe ID; see `RecipePathParams`). No query parameters or body are documented.
- **Responses:** `200` — `RemoveFavoriteResponse`, a [multi-shape success body](#multi-shape-success-responses); its Arabic message constant is `تمت إزالة الوصفة من المفضلة.`. `401` — [AuthenticationException](#error-response-contracts). `404` — [ModelNotFoundException](#error-response-contracts).

## Authentication endpoints

No path/query parameters, pagination, filtering or sorting are documented for these six operations.

### POST /auth/guest

- **Operation:** `auth.guest`. Creates a guest and issues a token. The summary directs the app to call it once and retain the token.
- **Auth and headers:** Public; see [common headers](#authentication-and-headers).
- **Request:** No body is documented.
- **Responses:** `200` — `DataResponse<UserResource>`. `429` — [TooManyRequestsResponse](#error-response-contracts). The quota is not documented.

### POST /auth/otp

- **Operation:** `auth.otp`. Texts a sign-in code to an Egyptian mobile number, with or without an account. The documented limit is one code per minute and five per hour per number.
- **Auth and headers:** Public; send JSON and see [common headers](#authentication-and-headers).
- **Request:** Required JSON body, `SendOneTimePasswordRequest`. Its only documented field is required, non-null `phone: string`. Exact number format, accepted prefixes and normalization are not documented.
- **Responses:** `200` — `SendOtpResponse`, a [multi-shape success body](#multi-shape-success-responses); its Arabic message constant is `تم إرسال رمز التحقق.`. `422` — [ValidationException](#error-response-contracts). `429` — [TooManyRequestsResponse](#error-response-contracts).

### POST /auth/register

- **Operation:** `auth.register`. Registers a phone number using the code sent to it. Optionally transfer the guest's saved items by passing the guest token, then replace it with the returned token.
- **Auth and headers:** No required bearer authentication; optional guest bearer token. Send JSON and see [common headers](#authentication-and-headers).
- **Request:** Required JSON body, `RegisterRequest`. All three fields are required and non-null: `name: string` (maximum length 100), `phone: string`, `code: string`. No formal phone or code pattern or length is documented.
- **Responses:** `200` — `DataResponse<UserResource>`. `422` — [ValidationException](#error-response-contracts). `429` — [TooManyRequestsResponse](#error-response-contracts).
- **Prose-only statuses:** `400` for a wrong or expired code. `409` for a number that already has an account; the summary directs callers to sign in with the same code. Neither status is defined in the operation's response map; their content types and bodies are not documented.

### POST /auth/sign-in

- **Operation:** `auth.sign-in`. Signs in to an existing phone account using the texted code. Optionally merge the guest's saved items by passing the guest token, then replace it with the returned token.
- **Auth and headers:** No required bearer authentication; optional guest bearer token. Send JSON and see [common headers](#authentication-and-headers).
- **Request:** Required JSON body, `SignInRequest`. `phone: string` and `code: string` are both required and non-null. No formal phone or code pattern or length is documented.
- **Responses:** `200` — `DataResponse<UserResource>`. `422` — [ValidationException](#error-response-contracts). `429` — [TooManyRequestsResponse](#error-response-contracts).
- **Prose-only statuses:** `400` for a wrong or expired code. `404` for a number with no account; the summary directs callers to collect a name and register with the same code. Neither status is defined in the operation's response map; the `404` is **not** linked to `ModelNotFoundException`. Their content types and bodies are not documented.

### GET /auth/me

- **Operation:** `auth.me`. Returns the user associated with the token, either a guest or a registered user.
- **Auth and headers:** Bearer required; see [common headers](#authentication-and-headers).
- **Request:** No body is documented.
- **Responses:** `200` — `DataResponse<UserResource>`. `401` — [AuthenticationException](#error-response-contracts). The schema does not clarify whether this route includes `token`.

### POST /auth/sign-out

- **Operation:** `auth.sign-out`. Revokes the token sent with the request; other devices stay signed in.
- **Auth and headers:** Bearer required; see [common headers](#authentication-and-headers).
- **Request:** No body is documented.
- **Responses:** `200` — `SignOutResponse`, a [multi-shape success body](#multi-shape-success-responses); its Arabic message constant is `تم تسجيل الخروج.`. `401` — [AuthenticationException](#error-response-contracts).

## Shared and reusable TypeScript types

The snippets form one set of declarations. `?` means a property may be omitted, whereas `| null` means the value may explicitly be null. Integers are represented as `number`; comments/tables preserve constraints TypeScript cannot enforce. Date-time values are wire-format strings, not `Date` instances. `unknown` represents an unconstrained schema (`{}`), not a promise that the value exists beyond the schema's explicit required keys. Omitted properties/types are not inferred from their names. OpenAPI does not close these object schemas to additional keys; the interfaces describe the documented keys, not a rule to reject extra keys.

### Request headers, parameters and auth payloads

```ts
export type ApiLanguage = "ar" | "en";
export type BearerAuthorization = `Bearer ${string}`;

export interface LocalizedRequestHeaders {
  "Accept-Language"?: ApiLanguage;
}

export interface OptionalBearerRequestHeaders extends LocalizedRequestHeaders {
  Authorization?: BearerAuthorization;
}

export interface BearerRequestHeaders extends LocalizedRequestHeaders {
  Authorization: BearerAuthorization;
}

export interface JsonRequestHeaders extends LocalizedRequestHeaders {
  "Content-Type": "application/json";
}

export interface GuestAwareJsonRequestHeaders extends JsonRequestHeaders {
  Authorization?: BearerAuthorization;
}

export interface RecipePathParams {
  recipe: number; // integer
}

export type SortDirection = "asc" | "desc";

export interface RecipeSortField {
  type: SortDirection;
}

// From the documented sort keys and directions, not a closed OpenAPI schema.
// Support for combining the keys is not documented.
export interface RecipeSort {
  published_at?: RecipeSortField;
  cook_minutes?: RecipeSortField;
}

export interface FavoritesQuery {
  has_video?: boolean;
  per_page?: number; // integer; default 15; documented maximum 150
}

export interface RecipesQuery extends FavoritesQuery {
  tags?: string; // comma-separated slugs
  "tags[]"?: string[]; // alternate bracket-array form from the description
  meal?: string;
  upcoming_meal?: boolean;
  dish_type?: number; // integer
  search?: string;
  quick?: boolean;
  featured?: boolean;
  sort?: RecipeSort; // serialize with bracket keys as documented
}

export interface SendOneTimePasswordRequest {
  phone: string;
}

export interface SignInRequest extends SendOneTimePasswordRequest {
  code: string;
}

export interface RegisterRequest extends SignInRequest {
  name: string; // maxLength: 100
}
```

### Resources and response envelopes

```ts
export interface DataResponse<T> {
  data: T;
}

export interface PaginationMeta {
  current_page: number; // integer, minimum 1
  last_page: number; // integer, minimum 1
  per_page: number; // integer, minimum 0; number of items shown per page
  total: number; // integer, minimum 0; total items being paginated
}

export interface PaginatedRecipesResponse extends DataResponse<
  RecipeResource[]
> {
  meta: PaginationMeta;
}

export interface EnumResource {
  value: string;
  label: string;
}

export interface MediaResource {
  id: number; // integer
  name: string;
  mime_type: string | null;
  url: string;
  order: number | null; // integer when non-null
}

export interface VideoResource {
  url: string | null;
  duration: number | null; // integer when non-null; unit not documented
}

export interface DishTypeResource {
  id: number; // integer
  name: string | null;
  image?: MediaResource | null;
}

export interface DishTypeListItem extends DishTypeResource {
  image: MediaResource | null;
}

export interface MealResource {
  id: number; // integer
  slug: string;
  name: string | null;
  image?: MediaResource | null;
}

export interface MealListItem extends MealResource {
  image: MediaResource | null;
}

export interface TagResource {
  id: number; // integer
  slug: string;
  name: string | null;
}

export interface RamadanCardResource {
  is_ramadan: boolean;
  day: number | null; // integer when non-null
  upcoming_meal: EnumResource;
  upcoming_meal_at: string; // date-time
}

export interface RecipeIngredientResource {
  id: number; // integer
  text: string | null;
  quantity: string | null;
  unit: EnumResource | null;
}

export interface RecipeStepResource {
  text: string | null;
  timer_seconds: unknown; // key required; value schema is {}
}

export interface RecipeResource {
  id: number; // integer
  title: string | null;
  description: string | null;
  cook_minutes: number; // integer
  difficulty: EnumResource;
  cost_per_person: string;
  is_featured: string;
  is_free: boolean;
  is_locked: boolean;
  is_favorite: string;
  has_video: boolean;
  steps?: RecipeStepResource[] | null;
  published_at: string | null; // date-time when non-null
  image?: MediaResource | null;
  video?: VideoResource | null;
  dish_type?: DishTypeResource;
  meals?: MealResource[];
  tags?: TagResource[];
  ingredients?: RecipeIngredientResource[];
}

export interface RecipeDetailResource extends RecipeResource {
  image: MediaResource | null;
  dish_type: DishTypeResource;
  meals: MealResource[];
  tags: TagResource[];
  ingredients: RecipeIngredientResource[];
}

export interface UserResource {
  id: number; // integer
  name: string;
  phone: string;
  is_guest: boolean;
  token?: string;
}
```

`EnumResource` does not enumerate values for meal, difficulty or unit. `is_featured` and `is_favorite` are strings in the source, unlike the boolean `featured` query parameter and boolean `is_free`, `is_locked` and `has_video` response fields. Do not coerce the string fields to booleans without an agreed value mapping. The spec does not document money format or currency for `cost_per_person`, URL format guarantees for media, or when optional recipe properties appear beyond the route-specific required keys above.

### Multi-shape success responses

Four operations declare a JSON `200` response using the same five-branch `anyOf` layout, with a different Arabic message constant for each operation. These are alternatives, not a discriminated union:

1. Required `message` (the operation's literal), required `error` and required `errors: string`.
2. Required `message` (the same literal) and required `error`.
3. Required `message`, whose schema is `anyOf` the literal and unconstrained `{}`; its effective value type is `unknown`. Additional keys are allowed.
4. Required `data` (unconstrained `{}`); additional keys are allowed.
5. Required `data: null`.

Here `error` has required `code` and `request_id` keys; the latter's value is unconstrained. The unconstrained branches overlap the literal and null branches. A `200` therefore does not guarantee a string `message`, a `data` key or a usable `error` object. The source does not identify which branch is actually returned on success in either language.

```ts
export type DocumentedErrorCode =
  | "bad_request"
  | "unauthenticated"
  | "forbidden"
  | "not_found"
  | "method_not_allowed"
  | "conflict"
  | "validation_failed"
  | "too_many_requests"
  | "server_error"
  | "service_unavailable";

export interface EmbeddedError {
  code: DocumentedErrorCode;
  request_id: unknown;
}

export interface LiteralMessageWithError<Message extends string> {
  message: Message;
  error: EmbeddedError;
}

export interface LiteralMessageWithErrors<
  Message extends string,
> extends LiteralMessageWithError<Message> {
  errors: string;
}

export interface UnconstrainedMessage {
  message: unknown;
  [key: string]: unknown;
}

export interface UnconstrainedData extends DataResponse<unknown> {
  [key: string]: unknown;
}

export type MultiShapeSuccess<Message extends string> =
  | LiteralMessageWithErrors<Message>
  | LiteralMessageWithError<Message>
  | UnconstrainedMessage
  | UnconstrainedData
  | DataResponse<null>;

export type AddFavoriteResponse =
  MultiShapeSuccess<"تمت إضافة الوصفة إلى المفضلة.">;
export type RemoveFavoriteResponse =
  MultiShapeSuccess<"تمت إزالة الوصفة من المفضلة.">;
export type SendOtpResponse = MultiShapeSuccess<"تم إرسال رمز التحقق.">;
export type SignOutResponse = MultiShapeSuccess<"تم تسجيل الخروج.">;
```

## Error response contracts

| Status                         | Source / TypeScript type                                                   | Documented JSON body                                                                                                                                           |
| ------------------------------ | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `401`                          | `AuthenticationException` (reusable)                                       | Required `message: string`, an error overview.                                                                                                                 |
| `404`                          | `ModelNotFoundException` (reusable)                                        | Required `message: string`, an error overview. Applies only where explicitly referenced, not to the sign-in prose-only `404`.                                  |
| `422`                          | `ValidationException` (reusable)                                           | Required `message: string` and `errors: Record<string, string[]>`. The object keys are validation field names; key set and message strings are not enumerated. |
| `429`                          | `TooManyRequestsResponse` (inline on the four public auth POST operations) | Required `message: string`, an error overview. Rate-limit/Retry-After response headers are not documented.                                                     |
| `400`, `409`, prose-only `404` | Register and/or sign-in summaries only; see those operations               | Not documented. Treat the body as `unknown` if exposed to frontend code.                                                                                       |

```ts
export interface MessageErrorResponse {
  message: string;
}

export type AuthenticationException = MessageErrorResponse;
export type ModelNotFoundException = MessageErrorResponse;
export type TooManyRequestsResponse = MessageErrorResponse;

export interface ValidationException extends MessageErrorResponse {
  errors: Record<string, string[]>;
}
```

The `EmbeddedError` fields and error-code enum are from the four ambiguous `200` schemas only. Those fields are not part of the declared `401`, `404`, `422` or `429` shapes. Enum entries do not independently document HTTP responses; there is no global error response, response header schema, or documented 5xx body.

## Documentation gaps and backend questions

| Scope                                                                                                                             | What is incomplete or ambiguous                                                                                                                                                                                     | Question for the backend team                                                                                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PUT /favorites/{recipe}`, `DELETE /favorites/{recipe}`, `POST /auth/otp`, `POST /auth/sign-out`                                  | `200` uses overlapping, partly unconstrained success/error-like branches.                                                                                                                                           | What is the exact success body in both languages? Are error-shaped branches valid on `200`? If so, what is the stable discriminator, and what is the type of `error.request_id`?                    |
| `POST /auth/register`, `POST /auth/sign-in`                                                                                       | Business errors are mentioned only in operation summaries; optional guest bearer behavior is prose-only.                                                                                                            | Add the missing status/content/schema entries and document how an absent, expired or non-guest bearer affects migration.                                                                            |
| `POST /auth/guest`, register, sign-in, `GET /auth/me`; `UserResource`                                                             | Issuance summaries imply a token, but the shared schema marks it optional. Guest `name` and `phone` are required non-null strings with no documented placeholder or guest-specific semantics.                       | Is the token always present on issuance and absent on `/auth/me`? What values represent missing guest profile fields? What are token lifetime and invalidation rules?                               |
| OTP, register and sign-in request schemas                                                                                         | Phone and OTP code are typed as strings only. OTP quotas are stated, but the other auth quotas and retry metadata are absent.                                                                                       | Which phone representations and OTP lengths/characters are accepted? How long is the code valid, and how should clients determine when to retry?                                                    |
| `GET /recipes`, `GET /favorites`                                                                                                  | Pagination metadata exists without a documented page selector. Favourites claims the recipe filters but models only `has_video` and `per_page`. Boolean and nested sort serialization are only partially described. | How does the client request the next page? Which filters and sort keys work for favourites? Which boolean encodings and combinations are supported? Is an excessive `per_page` clamped or rejected? |
| Recipe card/detail responses; `RecipeResource`, `RecipeIngredientResource`, `RecipeStepResource`, `VideoResource`, `EnumResource` | String flag value sets, optional field conditions, cost and quantity formatting, timer type, video duration unit and enum value sets are not documented.                                                            | Confirm actual flag values, lock/detail visibility, field presence rules, cost/currency and quantity formats, timer type/nullability, video duration unit and enum values.                          |
| `GET /ramadan`; `RamadanCardResource`                                                                                             | The shape is defined, but the timezone and behavior outside Ramadan are not documented for this endpoint.                                                                                                           | What are the timezone/date-time guarantees and which upcoming meal and timestamp are returned outside Ramadan?                                                                                      |
| All operations / deployment                                                                                                       | Only one HTTP server is listed. No production/HTTPS address, CORS contract, response headers or body examples are provided.                                                                                         | What is the supported HTTPS base URL for frontend use? Can the contract include CORS and representative success/error payloads with synthetic values?                                               |

## Source and verification

- **Extraction date:** 2027-01-01 (Africa/Cairo).
- **Documentation UI:** [Orange Foodies API](http://5.222.7.81.nip.io/docs/api#/).
- **Original machine-readable source:** [OpenAPI JSON](http://5.222.7.81.nip.io/docs/api.json). The standalone JSON matched the original document embedded by the UI.
- **Scope:** 16 discovered / 16 documented operations, including separate PUT and DELETE operations on the same favourites path. All 14 reusable schemas and all 3 reusable responses are represented. The backend questions above identify gaps within the covered operations and schemas, not omitted endpoints.
- **Checks:** Compared the operation inventory and documented status codes with the JSON, resolved all 38 local references, and compiled the TypeScript snippets with strict optional-property checking and assertions against the source shapes.
- **Method:** Read-only documentation retrieval and static comparison. No application endpoint was called, no backend data was modified, and no runtime behavior was tested.
