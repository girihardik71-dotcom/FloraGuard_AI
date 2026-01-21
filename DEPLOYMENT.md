# Deployment Guide for FloraGuard AI

## 1. Prepare your Local Repository

Since you encountered an issue committing automatically, please run the following commands in your terminal to configure your git identity (if you haven't already) and commit your code:

```bash
git config --global user.email "your_email@example.com"
git config --global user.name "Your Name"
git commit -m "Initial commit for FloraGuard AI"
```

## 2. Push to GitHub

1.  **Log in to GitHub** and create a **New Repository**.
    *   Name it `flora-guard-ai` (or any name you prefer).
    *   Do **not** check "Initialize with README", .gitignore, or license (since we already have them).
2.  **Copy the URL** of your new repository (e.g., `https://github.com/yourusername/flora-guard-ai.git`).
3.  **Link your local folder** to GitHub by running these commands in your terminal:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/flora-guard-ai.git
git push -u origin main
```

*(Replace `YOUR_USERNAME` and the URL with your actual repository URL)*

## 3. Deploy to Vercel

1.  **Log in to [Vercel](https://vercel.com/)**.
2.  Click **"Add New..."** -> **"Project"**.
3.  Select **"Continue with GitHub"**.
4.  Find your `flora-guard-ai` repository in the list and click **"Import"**.
5.  **Configure Project**:
    *   Framework Preset: **Other** (since this is a plain HTML/JS site).
    *   Root Directory: `./` (default).
6.  Click **"Deploy"**.

Vercel will build your site and give you a live URL (e.g., `flora-guard-ai.vercel.app`) in less than a minute.
