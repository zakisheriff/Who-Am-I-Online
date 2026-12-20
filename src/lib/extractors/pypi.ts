import { get } from "../http";
import { field, type Extractor } from "../checks";

/** PyPI's official XML-RPC user_packages call; the profile page itself sits behind a browser check. */
export const pypi: Extractor = {
  id: "pypi",
  name: "PyPI",
  category: "dev",
  icon: "siPypi",
  pattern: /^[a-z0-9_.-]{2,40}$/i,
  async run(u, { signal }) {
    const safe = u.replace(/[<>&'"]/g, "");
    const body = `<?xml version="1.0"?><methodCall><methodName>user_packages</methodName><params><param><value><string>${safe}</string></value></param></params></methodCall>`;
    const r = await get("https://pypi.org/pypi", { signal, method: "POST", body, headers: { "content-type": "text/xml" } });
    if (!r || r.status !== 200 || r.text.includes("<fault>")) return null;
    // Each package comes back as [role, name]; an unknown user returns an empty array.
    const names = [...r.text.matchAll(/<string>(Owner|Maintainer)<\/string><\/value>\s*<value><string>([^<]+)<\/string>/g)].map((m) => m[2]);
    if (!names.length) return null;
    return {
      site: "pypi",
      platform: "PyPI",
      category: "dev",
      icon: "siPypi",
      url: `https://pypi.org/user/${u}/`,
      username: u,
      posts: names.length,
      fields: [...field("Projects", names.length), ...field("Recent", names.slice(0, 3).join(", "))],
    };
  },
};
