declare module "virtual:build-info" {
  /** Version from package.json, injected at build time. */
  export const version: string;
  /** Short commit hash of the build, injected at build time. */
  export const commitHash: string;
}
