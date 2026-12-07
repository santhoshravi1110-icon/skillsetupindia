# Manual GitHub and Vercel upload

## GitHub

1. Create an empty repository on GitHub. Do not add a README, .gitignore, or license there.
2. Open this `skillsetupindia-upload` folder in VS Code.
3. In the Source Control panel, initialize a repository, commit all files, add the GitHub repository as `origin`, and push the `main` branch.

## Vercel

1. Sign in to Vercel and choose **Add New > Project**.
2. Import the GitHub repository created above.
3. Leave the framework preset as **Other** and the build command empty.
4. Deploy.
5. After deployment, open `/api/health` on your Vercel URL to verify the backend.

## Important limitation

This is a demo deployment. Vercel serverless storage is temporary: registered accounts, submitted assessments, postings, applications, and uploaded files can disappear after a function restart. For persistent production data and uploads, migrate SQLite and `uploads/` to a managed database and object storage service.

## Never upload

Do not add `.env.local`, `node_modules`, `.git`, `.vercel`, `uploads`, or any `*.db` / `*.sqlite` database files. The included ignore files already exclude them.
