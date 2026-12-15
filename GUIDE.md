# Publish your portfolio on GitHub Pages: step by step

Your site address will be: https://YOUR-USERNAME.github.io
(replace YOUR-USERNAME with your GitHub username, for example SakshiShah710)

Time needed: about 30 to 45 minutes the first time.

---------------------------------------------------------------------

## Part 1. Install the tools (once)

1. Node.js (LTS version): https://nodejs.org  -> download, install, keep all defaults.
2. Git: https://git-scm.com/downloads -> download, install, keep all defaults.
3. VS Code: https://code.visualstudio.com -> download and install.
4. A GitHub account: https://github.com/signup (skip if you have one).

Check the installs. Open a terminal (Windows: search "PowerShell"; Mac: search "Terminal") and run:

    node -v
    git --version

Both should print a version number. Node should be 18.20 or higher (22 is best).

Tell Git who you are (once; use the same email as your GitHub account):

    git config --global user.name "Sakshi Shah"
    git config --global user.email "your-github-email@example.com"

---------------------------------------------------------------------

## Part 2. Open the project in VS Code

1. Unzip `sakshi-portfolio.zip` to a folder you will remember, for example
   Documents/sakshi-portfolio. The folder must directly contain `package.json`.
2. Open VS Code -> File -> Open Folder -> choose that folder.
3. Open the built-in terminal: menu Terminal -> New Terminal. Everything below is typed there.

Install the site's packages (takes about a minute):

    npm install

Start the site on your computer:

    npm run dev

Open the address it prints (usually http://localhost:4321) in your browser. You should see the site.
Every time you save a file in VS Code, the page refreshes by itself.
Stop it any time with Ctrl + C in the terminal.

---------------------------------------------------------------------

## Part 3. Where things are (what to edit)

    src/data/site.ts                 your intro, about text, interests, publications, achievements, skills, email, LinkedIn
    src/content/projects/*.md        one file per project (the text at the top between the --- lines)
    src/pages/index.astro            the landing page layout
    src/pages/projects/[slug].astro  the layout of every project page
    src/styles/global.css            colours and spacing (colours are the first lines: --accent is the teal)
    public/images/                   your photos go here
    public/Sakshi_Shah_CV.pdf        the CV file the "Download CV" button opens (replace it with your final CV)
    astro.config.mjs                 the site address (see Part 4, step 3)

To add photos to a project:

1. Copy the photos into `public/images/projects/` (use short names like `swarm-1.jpg`, no spaces).
   Tip: keep each photo under about 500 KB (resize large phone photos first).
2. Open the project file, for example `src/content/projects/swarm-uav.md`, and add under the other lines at the top:

       images:
         - src: images/projects/swarm-1.jpg
           alt: Five drones flying in formation in the Gazebo simulator
           caption: Swarm in simulation
         - src: images/projects/swarm-2.jpg
           alt: Hardware prototype with Raspberry Pi and Pixhawk
           caption: Hardware prototype

3. Save. The first photo becomes the project's card image on the home page, and all photos
   appear on the right side of the project page. Until a project has photos, no photo box is shown.

To add a new project: copy any file in `src/content/projects/`, rename it (for example `my-project.md`),
and change the text at the top. The page appears automatically.

---------------------------------------------------------------------

## Part 4. Put it on GitHub

### 1. Create the repository

1. Go to https://github.com/new
2. Repository name: **YOUR-USERNAME.github.io** (exactly, with your username, all one word).
   Example: SakshiShah710.github.io
3. Choose **Public** (GitHub Pages needs Public on a free account).
4. Do NOT tick "Add a README", ".gitignore" or a licence. Leave the repository empty.
5. Click **Create repository**.

### 2. Check the site address in the code

Open `astro.config.mjs` in VS Code. The line

    site: 'https://SakshiShah710.github.io',

must match your username. Change it if your username is different, and save.

(Because the repository is named YOUR-USERNAME.github.io, you do NOT need a `base` line.
If you ever name the repository differently, for example "portfolio", add `base: '/portfolio',`
under the `site` line, and the address becomes https://YOUR-USERNAME.github.io/portfolio.)

### 3. Send the code to GitHub

In the VS Code terminal, type these lines one at a time. Replace YOUR-USERNAME.

    git init
    git branch -M main
    git add .
    git commit -m "First version of my portfolio"
    git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
    git push -u origin main

The first push opens a browser window to sign in to GitHub. Approve it.
If it asks for a password in the terminal: GitHub no longer accepts account passwords there.
Use the browser sign-in, or create a token at https://github.com/settings/tokens
(classic token, tick "repo") and paste it as the password.

Refresh the repository page on GitHub. You should see all your files.

### 4. Turn on GitHub Pages

1. In the repository on GitHub: **Settings** (top bar) -> **Pages** (left menu).
2. Under **Build and deployment** -> **Source**, choose **GitHub Actions**.
   (Do not choose "Deploy from a branch".)

### 5. Wait for the build

1. Click the **Actions** tab in the repository.
2. You will see a run called "Deploy to GitHub Pages". Wait 1 to 2 minutes until it has a green tick.
   If it is already finished with a red cross because you changed the setting after the push,
   open it and click **Re-run all jobs**.
3. Open https://YOUR-USERNAME.github.io

That is your website address. Put this link on your CV or in your application.
Test it on your phone too.

---------------------------------------------------------------------

## Part 5. Updating the site later

Every change is three steps. In the VS Code terminal:

    git add .
    git commit -m "Describe the change, for example: add rover photos"
    git push

The site updates by itself about 1 to 2 minutes later. (In VS Code you can also use the Source Control
icon on the left: type a message, click Commit, then Sync Changes.)

---------------------------------------------------------------------

## Problems and fixes

- **The page is blank or has no styling:** the site address in `astro.config.mjs`, or the repository name,
  does not match. Check Part 4, steps 1 and 2.
- **Actions shows a red cross:** click the run, then the red step, and read the error.
  Most often: Pages source is not set to "GitHub Actions" (Part 4, step 4). Fix it, then Re-run all jobs.
- **404 page not found at the address:** wait 2 minutes after the first green tick, then refresh with Ctrl + F5.
- **`git push` is rejected:** you probably created the repository with a README. Run
  `git pull origin main --allow-unrelated-histories`, then `git push`.
- **`npm install` fails:** check `node -v` is 18.20 or higher; install the current LTS from nodejs.org.
- **A photo does not show:** the file name in the .md file must match the file in `public/images/projects/`
  exactly (capital letters count), and the path starts with `images/` with no leading slash.

---------------------------------------------------------------------

## Before you share the link (privacy check)

- The site shows only your email and LinkedIn. Your phone number, home address and date of birth are not on it.
- `public/Sakshi_Shah_CV.pdf` is a web version of the CV without those details. If you replace it with
  another CV, check the header first, because everything in this repository is public.
- Do not upload anything private to this repository (transcripts, ID, passport).
