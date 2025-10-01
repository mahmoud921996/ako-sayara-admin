const base = function () {
  const env = import.meta.env;
  if (env.MODE === "production") {
    return env.VITE_APP_ADMIN_PRODUCTION
  }
  else {
    return env.VITE_APP_ADMIN_DEV;
  }
};
export const baseURL = base();
