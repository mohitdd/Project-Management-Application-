const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");

export const apiUrl = (path: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!baseUrl) {
    return path;
  }

  return `${trimTrailingSlash(baseUrl)}${path}`;
};
