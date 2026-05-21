# ApplyWise Career Hub

ApplyWise Career Hub is a simple job search dashboard you can run in a browser. It helps you track job applications, score job fit, save notes, organize interview preparation, and export your job pipeline.

This project was created as a fresh, renamed, beginner-friendly version inspired by career workflow dashboards. It does not use the original project name and it does not require Node.js or npm to run.

## Features

- Add job applications with title, company, location, link, status, priority, skills, and notes
- Filter jobs by keyword and status
- Sort jobs by fit score, newest, or priority
- Update job status directly from the tracker
- Delete jobs
- Save data in browser localStorage
- Export jobs as JSON
- Resume checklist
- Interview story prompts
- Follow-up schedule
- Mobile-friendly layout
- Ready for GitHub Pages

## Project files

```text
applywise-career-hub/
├── index.html
├── styles.css
├── app.js
├── README.md
├── .gitignore
└── .nojekyll
```

## How to run in VS Code

### Option 1: Open directly in browser

1. Open the folder in VS Code.
2. Right-click `index.html`.
3. Click `Reveal in Finder` on Mac or `Reveal in File Explorer` on Windows.
4. Double-click `index.html`.
5. The app opens in your browser.

### Option 2: Use the VS Code Live Server extension

1. Open VS Code.
2. Go to Extensions.
3. Install `Live Server` by Ritwick Dey.
4. Open the `applywise-career-hub` folder.
5. Right-click `index.html`.
6. Click `Open with Live Server`.

No `npm install` is needed.

## How to use the app

1. Add a job using the form on the left side.
2. Enter skills separated by commas, for example:

```text
React, JavaScript, CSS, Git
```

3. Use the status dropdown to track where the job is in your process.
4. Use filters to search your jobs.
5. Use the Export button to download your job data.

## Push to GitHub using VS Code terminal

Open the project folder in VS Code, then open Terminal.

Run these commands one by one:

```bash
git init
git add .
git commit -m "Initial commit for ApplyWise Career Hub"
git branch -M main
```

Create a new GitHub repository named:

```text
applywise-career-hub
```

Do not add a README, license, or gitignore on GitHub because this project already has files.

Then connect your local project to GitHub. Replace `YOUR-GITHUB-USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/applywise-career-hub.git
git push -u origin main
```

If you already added the wrong remote, fix it with:

```bash
git remote set-url origin https://github.com/YOUR-GITHUB-USERNAME/applywise-career-hub.git
git push -u origin main
```

## Publish with GitHub Pages

1. Open your GitHub repository.
2. Click `Settings`.
3. Click `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Branch: `main`.
6. Folder: `/root`.
7. Click `Save`.
8. Wait a minute, then GitHub will show your live website link.

## Notes

This project stores jobs in the browser. If you clear browser data, saved jobs may be removed. Use the Export button to back up your job data.
