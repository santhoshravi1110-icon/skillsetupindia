# Publish SkillSetupIndia on Railway

This folder is ready for Railway. It includes the Node server, frontend, and a Railway configuration file.

## 1. Put this folder on GitHub

Create a new, empty GitHub repository. Upload every file and folder in this `skillsetupindia-upload` folder. Do not upload files from the original project folder outside this package.

## 2. Create the live service

1. Go to [Railway](https://railway.com) and create a new project.
2. Choose **Deploy from GitHub repo** and select the repository.
3. Railway detects Node.js automatically. The supplied configuration uses `npm start` and checks `/api/health`.
4. When the first deployment completes, open the generated public domain.

## 3. Add permanent storage before using the app

1. Open the Railway service, select **Volumes**, and add a volume mounted at `/app/data`.
2. In the service **Variables**, add `DATA_DIR` with value `/app/data`.
3. Redeploy the service.

This makes both `skillsetu.db` and uploaded files persistent. Your initial database is generated automatically on first start. The database is intentionally not uploaded to GitHub because it may contain user data.

## 4. Verify

Open `https://your-domain/api/health`. It should return JSON with `"status":"ok"`. Then load the root URL and test registration, assessment submission, and an upload.

## Security before public launch

The current API allows cross-origin requests from any site and uses a built-in JWT fallback. Before a public launch, define a strong `JWT_SECRET` in Railway Variables and restrict CORS to your deployed domain.
