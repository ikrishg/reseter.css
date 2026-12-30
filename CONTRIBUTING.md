# 📄 Contributing Guide

## 💣 Reporting Bugs

This section guides you through submitting a bug report. Following these guidelines helps maintainers and the community understand your report 📝, reproduce the behaviour 💻 💻, and find related reports. 🔎

Since the new GitHub Issue forms, we only suggest you include the most information possible. But you can also **Perform a [cursory search](../../../issues)** to see if the enhancement has already been suggested. If it has, add a comment to the existing issue instead of opening a new one.

> **Note:** If you find a **Closed** issue that seems like it is the same thing that you're experiencing, open a new issue and include a link to the original issue in the body of your new one.

## 🛠 Reporting good feature requests

Bugs are tracked as github [issues](../../../issues). After you've determined which repository your bug is related to, create an issue on that repository.

Explain the problem and include additional details to help maintainers reproduce the problem:

- **Use a clear and descriptive title** for the issue to identify the problem.
- **Describe the exact steps which reproduce the problem** in as many details as possible.

- **Describe the behavior you observed after following the steps** and point out what exactly is the problem with that behavior.
- **Explain which behavior you expected to see instead and why.**
- **Include screenshots or animated GIFs** which show you following the described steps and demonstrate the problem. If you use the keyboard while following the steps, use [this tool](https://www.cockos.com/licecap/) to record GIFs on macOS and Windows, and [this tool](https://github.com/colinkeenan/silentcast) or [this tool](https://github.com/GNOME/byzanz) on Linux.

## Cloning the project & creating PR

**1.** Fork the repository. Use the [Fork button](https://github.com/ikrishg/reseter.css/fork) on the repository page.

**2.** Clone the forked repository.

```bash
git clone https://github.com/<your-username>/reseter.css.git
```

**3.** Navigate to the project directory.

```bash
cd reseter.css
```

**4.** Create a new branch (naming convention- type-description-issueNo)

Kindly give your branch a more descriptive name like `docs-contributing-guide-2` instead of `patch-1`.

You could follow this convention. Some ideas to get you started:

- Feature Updates: `feat-<brief 5-10 words-Description>-<ISSUE_NO>`
- Bug Fixes: `fix-<brief 5-10 words-Description>-<ISSUE_NO>`
- Documentation: `docs-<brief 5-10 words-Description>-<ISSUE_NO>`
- And so on...

```bash
git checkout -b your-branch-name
```

**5.** Install dependencies and verify the build (this repo uses [pnpm](https://pnpm.io/)):

```bash
pnpm install
pnpm run build
npx playwright install   # once, to get the browsers (add --with-deps on Linux)
pnpm test
```

**6.** Make the necessary changes.

If you change anything in `src/`, commit the rebuilt `dist/` too; CI fails when they differ. A change to rendered output needs a changelog entry that says what will look different, because sites load `@latest` from CDNs. Known rendering bugs are marked `test.fail()` in `test/reset.spec.js`; remove the marker with the fix.

**7.** Stage your changes and commit.

```bash
git add . # Stages all the changes
git commit -m "<your_commit_message>"
```

Your commit message should be something which gives concise idea of the issue you are solving.

**8.** Push your local commits to the remote repository.

```bash
git push origin your-branch-name
```

**9.** Create a new [pull request](https://help.github.com/en/github/collaborating-with-issues-and-pull-requests/creating-a-pull-request) from `your-branch-name`

🎉 Congratulations! You've made your first pull request! Now, you should wait until the maintainers review your pull request.

## Releasing

This repository does **not** use semantic-release or other automated publish bots.

Maintainers cut releases manually:

1. Date the entry in [CHANGELOG.md](CHANGELOG.md) and bump the version in [package.json](package.json), `README.md` and `docs/_config.yml` (`reseter_version`, `reseter_published_version`, `reseter_cdn` and `reseter_cdn_mini`). Do all of them before step 2: the tests compare them.
2. Run `pnpm install`, `pnpm run build` and `pnpm test`. The first time, also run `npx playwright install`.
3. Commit the version/changelog/dist changes on `main` and push. The docs deploy now, and their copy-paste links and install commands fail until step 5, so do not stop here.
4. Tag the release (for example `git tag v3.0.0`) and push only that tag. Re-creating an old tag runs the 2021 workflow stored in it.
5. Publish to npm: `pnpm publish` (from a clean tree with `prepublishOnly` build).
6. After a new major version is on npm, change `reseter_cdn_live` in `docs/_config.yml` to match. The site loads its own styles and demos from that range.

GitHub release notes can be copied from the CHANGELOG entry for that version.
