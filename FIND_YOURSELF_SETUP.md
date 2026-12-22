# Find Yourself — One-Time Setup Guide (3 Minutes)

Your website already includes:
- The **Find Yourself (`अपनी फ़ोटो खोजें`)** on-device face finder (zero server cost, selfies never leave the visitor's phone).
- Shared pretrained face model weights inside `public/models/` (lazy-loaded only when a visitor opens Find Yourself).
- A one-click **GitHub Actions** workflow (`.github/workflows/scan-day-faces.yml`) that indexes any public Google Drive day folder and auto-commits the tiny index file so Vercel redeploys automatically.

## Step 1: Create a Free Read-Only Google Drive API Key
1. Open [Google Cloud Console](https://console.cloud.google.com/) and create or pick a project.
2. Go to **APIs & Services → Library**, search **Google Drive API**, and click **Enable**.
3. Go to **APIs & Services → Credentials → Create Credentials → API key**.
4. Click **Edit API key** → under **API restrictions**, select **Restrict key** and choose only **Google Drive API**.
5. Copy the API key.

## Step 2: Add the Key to GitHub Secrets (Private)
1. Open your GitHub repo → **Settings → Secrets and variables → Actions**.
2. Click **New repository secret**.
3. Name: `GOOGLE_DRIVE_API_KEY`
4. Value: paste your restricted Drive API key and click **Add secret**.

## Step 3: Index Any Day with One Click
1. Open your GitHub repo → **Actions** tab.
2. Select **Scan Day Faces (Google Drive)** on the left.
3. Click **Run workflow** and enter:
   - `day_number` (e.g., `1`, `2`, `3`, `4`)
   - `drive_folder_url` (your public Google Drive folder link)
   - Optional Hindi/English labels and date (`18/12/2026`, etc.)
4. Wait a few minutes (roughly 3–8 minutes for 1,000–1,200 photos).
5. When it finishes, the compact `public/face-index/day-N.json` + updated `manifest.json` are committed automatically and Vercel redeploys—that day instantly becomes searchable in **Find Yourself**!

## Optional: Hosting the Model Weights on GitHub Pages
If you ever want to serve the ~12 MB model files from GitHub Pages instead of Vercel:
1. Copy the 6 files inside `public/models/` to a GitHub Pages repo/folder.
2. Set `VITE_FACE_MODELS_URL=https://<username>.github.io/<repo>/models` in Vercel Environment Variables.
3. Redeploy. No code changes needed.
