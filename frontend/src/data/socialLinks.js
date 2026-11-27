export const officialInstagramUrl = "https://www.instagram.com/earthghostfilm/";
export const officialXUrl = "https://x.com/egofflovesyou?s=11";

export function getInstagramProfileUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      ["instagram.com", "www.instagram.com"].includes(url.hostname) &&
      !url.username && !url.password && !url.port &&
      /^\/[a-z0-9._]{1,30}\/?$/i.test(url.pathname) ? url.href : null;
  } catch {
    return null;
  }
}
