# 🚀 Aditya Nadar — Personal Portfolio

A modern, professional portfolio built with **Next.js 14 + Tailwind CSS + Framer Motion**.

---

## 📁 Project Structure

```
aditya-portfolio/
├── components/          ← All React UI components
│   ├── Navbar.tsx       ← Sticky nav with dark/light toggle + mobile menu
│   ├── Hero.tsx         ← Full-screen hero with typing animation
│   ├── About.tsx        ← Bio, skills, education, experience, research
│   ├── Projects.tsx     ← Featured projects + live GitHub API repos
│   ├── Resume.tsx       ← Embedded PDF viewer + download button
│   ├── Contact.tsx      ← Contact form + social links
│   ├── Footer.tsx       ← Simple footer
│   └── ScrollProgress.tsx ← Thin gradient scroll indicator bar
│
├── lib/
│   └── data.ts          ← ⭐ ALL YOUR PERSONAL INFO LIVES HERE ⭐
│
├── pages/
│   ├── _app.tsx         ← Root app (ThemeProvider)
│   ├── _document.tsx    ← Custom HTML document
│   └── index.tsx        ← Main page (assembles all sections)
│
├── public/
│   ├── profile.jpg      ← ← ADD YOUR PHOTO HERE
│   ├── favicon.ico      ← ← ADD YOUR FAVICON HERE
│   └── cv/
│       └── resume.pdf   ← ← ADD YOUR RESUME PDF HERE
│
├── styles/
│   └── globals.css      ← Global styles, CSS variables, fonts
│
├── next.config.js       ← Next.js configuration
├── tailwind.config.js   ← Tailwind theme customisation
├── tsconfig.json        ← TypeScript config
├── vercel.json          ← Vercel deployment config
├── package.json         ← Dependencies
└── README.md            ← This file
```

---

## ✏️ Personalizing the Portfolio

**Edit only one file to update everything:**

```
lib/data.ts
```

It contains clearly labeled sections for:
- Name, email, phone, GitHub, LinkedIn
- Bio and professional summary
- Education history
- Work experience
- Skills by category
- Research publications
- Certifications
- Featured project details

---

## 🔧 Local Development

### Prerequisites
- Node.js 18+ ([download](https://nodejs.org))
- npm (comes with Node.js)

### Steps

```bash
# 1. Enter the project folder
cd aditya-portfolio

# 2. Install all dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open your browser at:
#    http://localhost:3000
```

---

## 💻 Running in Google Colab

Paste this into a Colab cell and run it:

```python
# ── STEP 1: Install Node.js in Colab ─────────────────────────────────────────
import subprocess, os

# Install Node.js 20 LTS
subprocess.run([
    "bash", "-c",
    "curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && apt-get install -y nodejs"
], check=True)

# Verify
subprocess.run(["node", "--version"], check=True)
subprocess.run(["npm", "--version"], check=True)
print("✅ Node.js installed!")
```

```python
# ── STEP 2: Upload and extract your project ───────────────────────────────────
# Upload aditya-portfolio.zip using the Files panel on the left, then:

import zipfile, os

with zipfile.ZipFile("aditya-portfolio.zip", "r") as z:
    z.extractall("/content/")

os.chdir("/content/aditya-portfolio")
print("✅ Project extracted!")
```

```python
# ── STEP 3: Install dependencies ─────────────────────────────────────────────
subprocess.run(["npm", "install"], cwd="/content/aditya-portfolio", check=True)
print("✅ Dependencies installed!")
```

```python
# ── STEP 4: Start dev server with ngrok tunnel ───────────────────────────────
# This gives you a public URL to view the site

!pip install pyngrok -q
from pyngrok import ngrok

# Start Next.js in background
import threading
def run_next():
    os.system("cd /content/aditya-portfolio && npm run dev")
t = threading.Thread(target=run_next, daemon=True)
t.start()

# Wait for server to start
import time
time.sleep(15)

# Create tunnel
public_url = ngrok.connect(3000)
print(f"🌐 Your portfolio is live at: {public_url}")
```

---

## 📦 Adding Your Assets in Colab

```python
# Upload profile photo
from google.colab import files

# Upload profile.jpg
uploaded = files.upload()
import shutil
shutil.copy(list(uploaded.keys())[0], "/content/aditya-portfolio/public/profile.jpg")
print("✅ Profile photo added!")
```

```python
# Upload resume PDF
uploaded = files.upload()
shutil.copy(list(uploaded.keys())[0], "/content/aditya-portfolio/public/cv/resume.pdf")
print("✅ Resume PDF added!")
```

---

## 📤 Exporting from Colab

```python
# Zip the project (excluding node_modules and .next)
import zipfile, os

def zipdir(path, ziph, exclude_dirs=None):
    exclude_dirs = exclude_dirs or []
    for root, dirs, files in os.walk(path):
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        for file in files:
            filepath = os.path.join(root, file)
            arcname = os.path.relpath(filepath, path)
            ziph.write(filepath, arcname)

with zipfile.ZipFile("/content/aditya-portfolio-clean.zip", "w", zipfile.ZIP_DEFLATED) as z:
    zipdir("/content/aditya-portfolio", z, exclude_dirs=["node_modules", ".next", ".git"])

from google.colab import files
files.download("/content/aditya-portfolio-clean.zip")
print("✅ Project downloaded!")
```

---

## 🐙 Uploading to GitHub

### Option A — GitHub Web UI (Easiest)
1. Create a new repo at [github.com/new](https://github.com/new)
2. Unzip `aditya-portfolio-clean.zip` on your computer
3. Drag and drop all files into the GitHub web UI

### Option B — Git CLI

```bash
# 1. Initialize git (inside the project folder)
git init
git add .
git commit -m "🚀 Initial portfolio commit"

# 2. Link to your GitHub repo
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# 3. Push
git branch -M main
git push -u origin main
```

---

## ▲ Deploying on Vercel

### Option A — Vercel Dashboard (Recommended)
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `portfolio` repo
4. Leave all settings as default (Vercel auto-detects Next.js)
5. Click **"Deploy"**
6. Done! Your site is live at `https://your-username.vercel.app` 🎉

### Option B — Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login
vercel login

# Deploy from project folder
cd aditya-portfolio
vercel

# For production deployment
vercel --prod
```

---

## 🔄 Updating the Portfolio

```bash
# Edit lib/data.ts with your new info, then:
git add .
git commit -m "✨ Update portfolio content"
git push

# Vercel auto-deploys on every push to main!
```

---

## 🎨 Customizing Colors & Fonts

Edit `tailwind.config.js` to change:
- `accent` color (currently electric cyan `#00D4FF`)
- `gold` color (currently `#F5C842`)
- Font families (`display`, `body`, `mono`)

Edit `styles/globals.css` to change:
- CSS custom properties (`--accent`, `--gold`, etc.)
- Global styles

---

## 📦 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | React framework with file-based routing |
| Tailwind CSS | Utility-first CSS |
| Framer Motion | Animations and transitions |
| react-type-animation | Typing effect in hero |
| next-themes | Dark/light mode |
| react-icons | Icon library |
| GitHub REST API | Live repo fetching |

---

## 🙋 Support

Having issues? Check:
- Node.js version: `node --version` (should be 18+)
- All dependencies installed: `npm install`
- PDF placed at: `public/cv/resume.pdf`
- Profile photo placed at: `public/profile.jpg`

---

Built with ❤️ for **Aditya Nadar** · [github.com/Nadarisgetae](https://github.com/Nadarisgetae)
