// Facts about the build that is serving this page, read from the system
// environment variables Vercel sets for every deployment. The page is static,
// so these values are fixed when it is built.

const sha = process.env.VERCEL_GIT_COMMIT_SHA;
const owner = process.env.VERCEL_GIT_REPO_OWNER;
const slug = process.env.VERCEL_GIT_REPO_SLUG;
const builtAt = new Date();

export const buildInfo = {
  commit: sha ? sha.slice(0, 7) : "local",
  commitUrl: sha && owner && slug ? `https://github.com/${owner}/${slug}/commit/${sha}` : undefined,
  environment: process.env.VERCEL_ENV ?? "development",
  builtAtIso: builtAt.toISOString(),
  builtAtLabel: `${builtAt.toISOString().replace("T", " ").slice(0, 16)} UTC`,
};
