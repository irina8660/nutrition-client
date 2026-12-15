export const getApiBaseUrl = () => {
  const environment = process.env.NEXT_PUBLIC_APP_ENV;
  const localApi = process.env.NEXT_PUBLIC_API_LOCAL;
  const devApi = process.env.NEXT_PUBLIC_API_DEV;
  const prodApi = process.env.NEXT_PUBLIC_API_PROD;

  let url: string | undefined;

  if (environment === "local") url = localApi || devApi;
  else if (environment === "dev") url = devApi;
  else if (environment === "prod") url = prodApi;
  else {
    console.error("Unknown or missing NEXT_PUBLIC_APP_ENV", environment);
    url = devApi;
  }

  if (!url) {
    console.error("API base URL is empty for NEXT_PUBLIC_APP_ENV=", environment);
    return "";
  }

  return url.replace(/\/$/, "");
};
