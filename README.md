# Fluid Simulation

Stir a 3D tank of particles in your browser. Blue particles move slowly. Fast particles turn yellow, orange and red. The simulation uses a particle-and-grid fluid solver, WebGL and a Canvas fallback.

**Run locally** by double-clicking `index.html` in the extracted folder. The page includes all its code and works offline. No package installation, server or API key is required.

## Controls

| Action | Mouse, touch or keyboard |
| --- | --- |
| Pull the water | Drag inside the tank |
| Push the water away | Right-click or hold Shift while dragging |
| Start a wave | Make wave or W |
| Pause or resume | Space |
| Restore the initial wave | R |
| Expand or restore the view | F |
| Adjust gravity, viscosity, brush size and playback speed | Settings |

## Publish on GitHub Pages

**Only `index.html` is needed to run the site.** It must sit at the top level of the repository. The other files let you share, study and rebuild the source.

1. Extract the ZIP. Open the folder where you see `index.html` and `README.md` together.
2. At [github.com/new](https://github.com/new), create a **public** repository named `fluid-simulation`. Leave the README, license and .gitignore options empty. This keeps the remote repository empty for the first push. Anyone can see a public repository.
3. Choose one upload method below. After uploading, follow **Enable Pages**.

### Option A — Use the GitHub website

On the new repository page, choose **uploading an existing file**. Drag in the extracted `index.html` for the simplest setup, or upload the extracted contents together to share the project. Commit the changes. Check that you can see `index.html` on the repository home page.

### Option B — Use Windows PowerShell

Open the extracted folder in File Explorer, click its address bar, type `powershell` and press Enter. Run each command in order. When prompted for your username, enter the GitHub account that owns the repository. These commands assume the name `fluid-simulation`.

```powershell
Test-Path .\index.html
```

Continue if it prints `True`. If it prints `False`, open the folder containing the extracted page first.

```powershell
git init -b main
git add .
git status
git commit -m "Add interactive fluid simulation"
$owner = Read-Host "GitHub username"
git remote add origin "https://github.com/$owner/fluid-simulation.git"
git remote -v
git push -u origin main
```

Check the staged file list before committing. Check the account and repository in the remote URL before pushing. Complete GitHub sign-in if prompted. If Git says "fetch first", check that you chose an empty repository. Avoid force-pushing over existing files.

### Enable Pages

1. Open the repository's **Settings** tab and select **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select the **main** branch and the **/(root)** folder. Click **Save**.
4. Once the deployment finishes, use **Visit site** on the Pages screen. Your public address usually looks like `https://YOUR-USERNAME.github.io/fluid-simulation/`.

If the page shows a 404, check the Pages deployment in **Actions** and confirm the exact lowercase filename `index.html` appears at the root of the selected branch. Upload the extracted files directly, without the ZIP or a surrounding folder.

## Edit the simulation

For a one-file project, edit `index.html` directly and refresh the browser. Search for `const stops` to change the color palette. If you prefer separate files, use the following source layout.

| File | What it controls |
| --- | --- |
| `src/template.html` | Interface, icons, download feature and placeholders for the source files |
| `src/style.css` | Layout, typography, color legend and controls |
| `src/physics.js` | Initial waves, gravity, collisions, particle motion and pressure |
| `src/render.js` | Camera, tank, speed colors, shaders and software renderer |
| `src/run.js` | Defaults, animation, pointer controls, keyboard shortcuts and settings |
| `build.mjs` | Combines the source files into a standalone page |
| `test.mjs` | Checks motion, bounds, particle counts and reset behavior |

**For edits in `src/` only**, use Node.js to rebuild the page. No npm packages are required. Save any direct changes to `index.html` elsewhere first because rebuilding overwrites that file.

```powershell
node build.mjs
node build.mjs --check
node test.mjs
```

After testing your updated page locally, publish your changes from the same Git folder.

```powershell
git add .
git status
git commit -m "Update fluid simulation"
git push
```

## References

- [GitHub's guide to pushing a local project](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)
- [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

The visual reference was Sebastian Lague’s *Coding Adventure: Simulating Fluids*. This project is an independent browser implementation.

