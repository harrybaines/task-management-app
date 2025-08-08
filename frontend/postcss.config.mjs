const isVitest =
  Boolean(process.env.VITEST) || Boolean(process.env.VITEST_WORKER_ID);

export default {
  plugins: isVitest ? [] : ["@tailwindcss/postcss"],
};
