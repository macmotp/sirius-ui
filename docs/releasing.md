# Preparing an alpha release

The prepared release uses `0.1.0-alpha.6` for all eight libraries, including the first public Ecommerce release, with the `alpha` dist-tag. Each package has public access and the npm registry configured in `publishConfig`. The root and all demo apps remain private. Existing Git tags through `v0.1.0-alpha.5` retain their original commits. The new release tag is `v0.1.0-alpha.6`; the npm distribution tag remains `alpha`, not `latest`.

## Validate the release

From the repository root, use the supported Node/npm versions and install with Yarn Classic.

1. Run `yarn install --frozen-lockfile`.
2. Run `npm run check`.
3. Run `npm run check:packages`. This builds and packs the libraries, installs their archives in a fresh temporary consumer through Yarn, checks Vue types and a production Vite build, renders public components on the server, and checks local documentation links. The test consumer uses Yarn resolutions to map unpublished internal versions to the packed archives. With a complete Yarn cache, use `npm run check:packages -- --offline`.
4. Inspect the archive paths printed by the check. Each archive includes compiled output, TypeScript declarations where applicable, the license, a README, and the agent documentation bundle. Charts also includes its bar and donut reference files.

Each library's `prepack` runs its build, including documentation generation. Standalone packing is supported from a checkout whose dependencies and library dependencies have already been built. `npm run check:packages` builds packages in dependency order and packs with lifecycle scripts skipped to reuse that output.

The documentation bundle mirrors the catalog, patterns, icon configuration, and package guides from this checkout. Guide links stay local to the bundle. Source and example links use `v<version>` in GitHub, so the corresponding tag must exist when users receive the release.

## Publish the prepared release

Confirm `npm whoami` reports `macmotp`. The packages use the personal `@macmotp` scope; no npm organization or account conversion is needed. Record the verified release in a commit and push a `v0.1.0-alpha.6` Git tag for that commit before publishing.

On main, stage the intended release files and review the staged diff before committing. The storefront uses the optimized images under `apps/ecommerce/public/images`.

```sh
git diff --cached
git commit -m "Prepare 0.1.0-alpha.6"
git push origin main
git tag -a v0.1.0-alpha.6 -m "SiriusUI 0.1.0-alpha.6"
git push origin v0.1.0-alpha.6
```

Run the following commands from the repository root in dependency order. Each workspace's `prepack` script rebuilds its distributable files and agent documentation. Run the commands separately and complete any npm authentication or staged-publish approvals before proceeding to dependent packages.

```sh
npm publish --workspace @macmotp/sirius-ui-theme --access public --tag alpha
npm publish --workspace @macmotp/sirius-ui-vue --access public --tag alpha
npm publish --workspace @macmotp/sirius-ui-charts --access public --tag alpha
npm publish --workspace @macmotp/sirius-ui-dashboard --access public --tag alpha
npm publish --workspace @macmotp/sirius-ui-auth --access public --tag alpha
npm publish --workspace @macmotp/sirius-ui-website --access public --tag alpha
npm publish --workspace @macmotp/sirius-ui-hospitality --access public --tag alpha
npm publish --workspace @macmotp/sirius-ui-ecommerce --access public --tag alpha
```

Check that each package's `alpha` tag resolves to `0.1.0-alpha.6`. Then repeat the installation in an independent consumer.

For subsequent releases, update all eight library versions and their exact internal dependency versions together. Update the demo dependency versions through Yarn, regenerate the lockfile, refresh release instructions and versioned README links, then repeat verification with a matching Git tag.

[npm package metadata](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/) and [npm pack](https://docs.npmjs.com/cli/v11/commands/npm-pack/) describe the manifest and archive controls used here.


## Package-name migration

The prepared names are `@macmotp/sirius-ui-theme`, `@macmotp/sirius-ui-vue`, `@macmotp/sirius-ui-charts`, `@macmotp/sirius-ui-dashboard`, and `@macmotp/sirius-ui-auth`. Website and Hospitality use `@macmotp/sirius-ui-website` and `@macmotp/sirius-ui-hospitality`. Ecommerce uses `@macmotp/sirius-ui-ecommerce`. All source imports, CSS entries, Vite aliases/externals, internal dependencies, examples and packed-consumer checks use these names. The repository URL and SiriusUI component/token names stay the same.

After publication, install `@macmotp/sirius-ui-vue@alpha` and import components from `@macmotp/sirius-ui-vue`, with CSS from `@macmotp/sirius-ui-vue/style.css`. The theme Tailwind entry is `@macmotp/sirius-ui-theme/tailwind.css`. Demo apps are private.

Verify a publication with `npm view @macmotp/sirius-ui-vue@0.1.0-alpha.6 version` and `npm dist-tag ls @macmotp/sirius-ui-vue`, repeating for each published package. The alpha tag should resolve to `0.1.0-alpha.6`. Publish/tag commands here are release instructions, not actions performed by updating the repository.
