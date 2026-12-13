# Strands Academy

The [home page](http://localhost:3000) introduces the four projects. Only the incident assistant is open. Its curriculum has 50 lessons plus orientation. The site builds from the repository’s Markdown and lesson PDFs. Course material stays public. Students run exercises in their own clone.

## Browse as a guest

From the repository root with Node.js 24 installed, run

```bash
npm --prefix web ci
npm --prefix web run dev
```

Open port 3000. Search with Ctrl+K or Cmd+K. **My learning** lists bookmarks and lessons with notes. The track selector puts your preferred working solution first. Guest data stays in this browser on this origin. The old `incident-v1` completion list is read automatically. A new hostname or port cannot read the old browser storage.

## How the site works

Next.js App Router prerenders the home page, the project map, lessons and resources. Share a direct link such as [/projects/incident-assistant/lessons/01](http://localhost:3000/projects/incident-assistant/lessons/01). Old links such as `/#page/1` still resolve. Interactive React components manage progress, search and diagrams. The UI uses TypeScript, Tailwind CSS, a shadcn button and Lucide icons.

Edit the original Markdown and restart the dev server to refresh course content. [prepare.mjs](prepare.mjs) reads the [course file list](lib/files.mjs), processes trusted repository Markdown with remark and rehype, highlights code with Shiki and generates a search index. Mermaid runs in the browser. Review embedded HTML before publishing. Both `generated/` and `public/` contain build artifacts.

For a production build on your machine, run `npm --prefix web run build` followed by `npm --prefix web start`. Guest mode is the default when Amplify settings are absent.

## Try account sync locally

Install Docker and a recent AWS CLI v2 with [Amplify Gen 3 local commands](https://docs.aws.amazon.com/amplify/latest/userguide/backend-local-workflow.html#_before_you_begin). From the repository root, run

```bash
npm --prefix web ci
aws amplifygen3 local run
```

Open the frontend URL printed by the CLI, usually http://localhost:3002. The CLI starts PostgreSQL, Auth, the Data API and a separate frontend build. The local email flow uses synthetic accounts and needs no AWS credentials. Use the same hostname for both test browsers. Stop the service with `aws amplifygen3 local stop`.

1. Complete a lesson as a guest, then create an account. Open **My learning** to import only missing completions. Guest notes and bookmarks remain local. Import only your own progress, especially on shared computers.
2. Open another lesson, bookmark it, save a note and choose a language.
3. Sign in to the same account in a separate browser. Resume the lesson and check the note. Sign out and check that another user cannot see it.

Cloud state loads at page initialization. Reload to see edits from a different device. Each field has an independent revision. A stale write fails. Copy any unsaved text before reloading. The site does not queue offline account edits. Guests on a shared browser share local notes.

## Data and tests

The [migration](../migrations/20261213000100_learning_state.sql) gives each account independent fields for completion, bookmark, note, most recent lesson and language per project. The primary key starts with the authenticated owner. [Row-level security](https://docs.aws.amazon.com/amplify/latest/userguide/backend-rls.html#backend-rls-enable) checks the identity at the database. Deleting the account also removes its progress.

Run `npm --prefix web test` for the migration, conflict and PostgreSQL policy tests. To test the actual Amplify package, run these commands from the repository root.

```bash
npm --prefix web run amplify
npm --prefix web run e2e
```

Playwright starts the hosting emulator on port 3114. It uses Chromium from `CHROMIUM` or `/usr/bin/chromium` when available. Otherwise install the bundled browser with `npx playwright install chromium` inside `web/`. Tests check prerendered pages, legacy links, search, guest progress, solution order and mobile layout.

With the local stack on its default ports, Python Playwright and Chromium installed, run `python web/test_amplify_local.py` for a two-browser integration test. It creates two disposable local users.

## Validate a clean release

Use Python 3, Git, Node.js 24 and Chromium. Run this from the repository root with port 3114 available.

```bash
python3 scripts/preview.py
```

The [preview script](../scripts/preview.py) checks the current **committed** revision in a temporary directory. It installs web dependencies from the lockfile, runs database tests, builds the Amplify package and tests it in Chromium. It needs no AWS account. Changes in your working tree are excluded. Compare the printed commit with the one you intend to release.

## Deploy a preview and enable GitHub

Deployment creates AWS resources. Confirm the intended account and [plan allowances](https://aws.amazon.com/amplify/pricing/) first. The [root configuration](../amplify.jsonc) runs the [Next.js adapter](package.json) and publishes the deployment manifest and assets from `web/.amplify`. Supply both `AMPLIFY_BACKEND_URL` and `AMPLIFY_BACKEND_PUBLISHABLE_KEY` at build time for account sync. Keep `.secrets/`, `amplify.local.json` and credentials out of Git. The browser build receives the backend URL and publishable key only.

1. Sign in with a recent AWS CLI v2 using [the AWS setup guide](https://docs.aws.amazon.com/amplify/latest/userguide/getting-started.html). Select the intended profile with `AWS_PROFILE` if needed. Set `PREVIEW_ACCOUNT` to the expected twelve-digit account ID and `PREVIEW_REGION` to your chosen AWS region. The command checks your identity, repeats the clean build and tests, then [deploys to preview](https://docs.aws.amazon.com/amplify/latest/userguide/getting-started.html#quickstart-deploy) from a separate clean copy. It has no production option.

   ```bash
   python3 scripts/preview.py --deploy --account "$PREVIEW_ACCOUNT" --region "$PREVIEW_REGION"
   ```

   Record the web origin printed by Amplify. Open it and check that **Sign in** appears. Deployed email accounts require verification. To obtain the GitHub callback URL, run the following command from the repository root in the same AWS session.

   ```bash
   backend=$(aws amplifygen3 backend info --env preview --region "$PREVIEW_REGION" --query BackendUrl --output text) && printf '%s/auth/callback/github\n' "${backend%/}"
   ```

2. Register a [GitHub OAuth app](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app) for that environment. Set the homepage to the web origin and the callback to `<backend URL>/auth/callback/github`. Follow [Amplify social sign-in](https://docs.aws.amazon.com/amplify/latest/userguide/backend-auth-social.html#backend-auth-social-configure).
3. Run `node web/github-provider.js preview PUBLIC_CLIENT_ID` with the public ID. This updates the JSON configuration and leaves only a secret reference. Use the console to set `GITHUB_CLIENT_SECRET` as a **secret** in the **BACKEND** scope and `ACADEMY_GITHUB=true` as a non-secret build variable for preview.
4. Commit the updated `amplify.jsonc` with the public ID and secret reference. Run the preview deployment command again. Check sign-in, sign-out, import and account isolation. Production uses a separate database, OAuth app, secret and configuration. Configure it independently when ready. When connecting Git, disable fork PR deployments for environments with backends as described in [the AWS guide](https://docs.aws.amazon.com/amplify/latest/userguide/backend-add-remove.html).
