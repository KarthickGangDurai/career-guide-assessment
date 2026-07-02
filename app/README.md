# Career Guide Assessment

A web-based assessment tool for high school graduates to explore their career path through open-ended questions. Responses are saved for mentors to review and provide personalized guidance.

## Features

- **5 Assessment Sections** with 49 open-ended questions total
- **Hidden Mentor Dashboard** with password protection
- **Analytics & Export** (JSON/CSV)
- **Mobile-friendly** responsive design

## Sections

1. **Personal Profile** - Name, age, sex, contact info, education
2. **Personality & Behavior** - Self-perception, motivation, teamwork style
3. **Skills & Strengths** - Subjects, hobbies, achievements, learning style
4. **Career Exploration** - Dream job, industries, goals, concerns
5. **Work Preferences** - Schedule, environment, solo/team, ideal workday

## Mentor Dashboard

- Access via "Mentor Access" button (top-right)
- Password: `careermentor2024`
- View all responses, search, analytics, export data

---

## Deploy to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and log in
2. Click **"New"** (green button) to create a new repository
3. Name it: `career-guide-assessment` (or any name you like)
4. Set it to **Public** (required for free GitHub Pages)
5. Click **"Create repository"**

### Step 2: Push This Project to GitHub

Open terminal/command prompt in this project folder and run:

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/career-guide-assessment.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Deploy to GitHub Pages

#### Option A: Automatic Deploy Script (Recommended)

```bash
npm run deploy
```

This will build the project and deploy the `dist/` folder to GitHub Pages.

#### Option B: Manual Setup via GitHub Website

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** (left sidebar)
4. Under **Source**, select **Deploy from a branch**
5. Select **Branch: gh-pages** and **Folder: / (root)**
6. Click **Save**

Wait 1-2 minutes, then your site will be live at:
`https://YOUR_USERNAME.github.io/career-guide-assessment/`

---

## Change the Mentor Password

Edit `src/utils/storage.ts` and update this line:

```typescript
const MENTOR_PASSWORD = 'careermentor2024';
```

Then rebuild and redeploy:

```bash
npm run build
npm run deploy
```

---

## Development

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- GitHub Pages for hosting
- localStorage for data persistence
