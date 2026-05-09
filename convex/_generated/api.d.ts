/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as approvalPacks from "../approvalPacks.js";
import type * as extractSubject from "../extractSubject.js";
import type * as findMatches from "../findMatches.js";
import type * as generateEmbedding from "../generateEmbedding.js";
import type * as generatePack from "../generatePack.js";
import type * as institutionReviews from "../institutionReviews.js";
import type * as matches from "../matches.js";
import type * as seed from "../seed.js";
import type * as studentProfiles from "../studentProfiles.js";
import type * as subjects from "../subjects.js";
import type * as uploads from "../uploads.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  approvalPacks: typeof approvalPacks;
  extractSubject: typeof extractSubject;
  findMatches: typeof findMatches;
  generateEmbedding: typeof generateEmbedding;
  generatePack: typeof generatePack;
  institutionReviews: typeof institutionReviews;
  matches: typeof matches;
  seed: typeof seed;
  studentProfiles: typeof studentProfiles;
  subjects: typeof subjects;
  uploads: typeof uploads;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
