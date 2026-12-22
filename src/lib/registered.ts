import { get, markBlocked } from "./http";
import type { Category } from "./types";

/**
 * Services whose sign-up form openly says whether an email is already in use.
 * Every check here is silent: none of them emails the owner, starts a password
 * reset or creates anything. `taken` returns undefined when the answer isn't
 * one we recognise, so a changed or blocked endpoint never reads as "no".
 */
type Registered = {
  id: string;
  name: string;
  category: Category;
  url: string;
  request: (email: string) => { url: string; json?: unknown; form?: Record<string, string>; headers?: Record<string, string> };
  taken: (body: string, status: number) => boolean | undefined;
};

const either = (body: string, yes: RegExp, no: RegExp) => (yes.test(body) ? true : no.test(body) ? false : undefined);

export const REGISTERED: Registered[] = [
  {
    id: "adobe",
    name: "Adobe",
    category: "art",
    url: "https://account.adobe.com/",
    request: (e) => ({ url: "https://auth.services.adobe.com/signin/v2/users/accounts", json: { username: e }, headers: { "X-IMS-ClientId": "adobedotcom2" } }),
    taken: (b, s) => (s === 200 ? either(b, /^\s*\[\s*\{/, /^\s*\[\s*\]/) : undefined),
  },
  {
    id: "atlassian",
    name: "Atlassian",
    category: "dev",
    url: "https://id.atlassian.com/",
    request: (e) => ({ url: "https://id.atlassian.com/rest/check-username", json: { username: e } }),
    taken: (b) => either(b, /"action"\s*:\s*"no_action"/, /"action"\s*:\s*"signup"/),
  },
  {
    id: "codecademy",
    name: "Codecademy",
    category: "dev",
    url: "https://www.codecademy.com/",
    request: (e) => ({ url: "https://www.codecademy.com/register/validate", json: { user: { email: e } } }),
    taken: (b) => either(b, /already been taken/i, /^\s*\{\s*\}\s*$/),
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    category: "dev",
    url: "https://www.hackerrank.com/",
    request: (e) => ({ url: "https://www.hackerrank.com/auth/valid_email", json: { email: e } }),
    taken: (b) => either(b, /"already_registered"/, /"status"\s*:\s*true/),
  },
  {
    id: "chess",
    name: "Chess.com",
    category: "gaming",
    url: "https://www.chess.com/",
    request: (e) => ({ url: `https://www.chess.com/callback/email/available?email=${encodeURIComponent(e)}` }),
    taken: (b) => either(b, /"reason"\s*:\s*"Email In Use"/i, /"isEmailAvailable"\s*:\s*true/),
  },
  {
    id: "mewe",
    name: "MeWe",
    category: "social",
    url: "https://mewe.com/",
    request: (e) => ({ url: `https://mewe.com/api/v2/auth/checkEmail?email=${encodeURIComponent(e)}` }),
    taken: (b) => either(b, /already taken/i, /"message"\s*:\s*"ok"/i),
  },
  {
    id: "anydo",
    name: "Any.do",
    category: "professional",
    url: "https://www.any.do/",
    request: (e) => ({ url: "https://sm-prod2.any.do/check_email", json: { email: e } }),
    taken: (b) => either(b, /"user_exists"\s*:\s*true/, /"user_exists"\s*:\s*false/),
  },
  {
    id: "insightly",
    name: "Insightly",
    category: "professional",
    url: "https://www.insightly.com/",
    request: (e) => ({ url: "https://accounts.insightly.com/signup/isemailvalid", form: { emailaddress: e } }),
    taken: (b) => either(b, /An account exists for this address/i, /^\s*true\s*$/),
  },
  {
    id: "diigo",
    name: "Diigo",
    category: "community",
    url: "https://www.diigo.com/",
    request: (e) => ({ url: `https://www.diigo.com/user_mana2/check_email?email=${encodeURIComponent(e)}` }),
    taken: (b) => either(b, /^\s*0\s*$/, /^\s*1\s*$/),
  },
  {
    id: "plurk",
    name: "Plurk",
    category: "social",
    url: "https://www.plurk.com/",
    request: (e) => ({ url: "https://www.plurk.com/Users/isEmailFound", form: { email: e } }),
    taken: (b) => either(b, /^\s*True\s*$/, /^\s*False\s*$/),
  },
];

export async function isRegistered(r: Registered, email: string, signal: AbortSignal): Promise<boolean> {
  const { url, json, form, headers } = r.request(email);
  const res = await get(url, {
    signal,
    method: json || form ? "POST" : "GET",
    body: json ? JSON.stringify(json) : form ? new URLSearchParams(form).toString() : undefined,
    headers: {
      Accept: "application/json",
      ...(json ? { "Content-Type": "application/json" } : form ? { "Content-Type": "application/x-www-form-urlencoded", "X-Requested-With": "XMLHttpRequest" } : {}),
      ...headers,
    },
  });
  const taken = res ? r.taken(res.text, res.status) : undefined;
  if (taken === undefined) markBlocked();
  return taken === true;
}
