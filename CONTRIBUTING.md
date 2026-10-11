# Contributing

Thank you for contributing to the IEEE SB SJCET website! To maintain a clean git history and ensure smooth collaboration, please follow the guidelines and Git etiquette outlined below.

---

## Branching model

- `main` — Stable/release branch. Only receives merges from `dev`.
- `dev` — Integration branch. All feature and bugfix work lands here first.
- Feature branches are cut from `dev` and prefixed:
  - `feat/` — new functionality
  - `fix/` — bug fixes
  - `chore/` — maintenance, tooling, dependencies
  - `refactor/` — code changes that neither fix a bug nor add a feature
  - `docs/` — documentation updates

Keep branch names short and descriptive using kebab-case, for example:
- `feat/navbar-dropdown`
- `fix/mobile-view-overflow`
- `chore/dependency-updates`

---

## Development setup

Clone the repository and install dependencies:

```bash
# Using npm
npm install

# Or using bun
bun install
```

Start the development server:

```bash
# Using npm
npm run dev

# Or using bun
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

Before committing, verify code quality and build status:

```bash
npm run lint
npm run build
```

---

## Commit etiquette

Follow [Conventional Commits](https://www.conventionalcommits.org/) standards for all commit messages:

```
<type>(<scope>): <short, imperative summary>
```

*(Scope is optional but recommended when touching specific sections/components).*

### Commit Types

- `feat` — A new feature or functionality
- `fix` — A bug fix
- `docs` — Documentation additions or edits
- `style` — Formatting, CSS tweaks, or styling changes that don't alter logic
- `refactor` — Code refactoring that neither fixes a bug nor adds a feature
- `chore` — Maintenance tasks, package upgrades, configuration changes
- `perf` — Code changes that improve performance

### Commit Rules

- Use the imperative present tense ("add" not "added" or "adds").
- Keep the first line concise (under 72 characters).
- Do not end the commit title with a period.

### Examples

```
feat(societies): add society pages and route navbar links
fix(navbar): prevent horizontal scroll on mobile viewport
style(hero): adjust badge padding and headline typography
docs: add contributing guide and git etiquette
chore: update next.js and react dependencies
```

---

## Pull Request (PR) workflow

1. **Sync with latest dev**:
   ```bash
   git checkout dev
   git pull origin dev
   ```

2. **Create your feature branch**:
   ```bash
   git checkout -b feat/your-feature-name
   ```

3. **Stage and commit changes**:
   Keep commits focused and atomic, following the commit etiquette above:
   ```bash
   git add .
   git commit -m "feat(module): add description of changes"
   ```

4. **Verify quality checks locally**:
   Ensure linting and building succeed with zero errors:
   ```bash
   npm run lint
   npm run build
   ```

5. **Push branch to remote**:
   ```bash
   git push -u origin feat/your-feature-name
   ```

6. **Submit Pull Request**:
   - Set the base branch to **`dev`** (do not target `main` directly).
   - Provide a clear summary of changes and reference any related issues.
   - For UI changes, attach screenshots or a brief screen recording.
   - Request review from maintainers and resolve any feedback before merging.