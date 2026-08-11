# 🎓 CMMS-R Exam Prep Web Application (Kate's Edition)

A high-performance, beautiful, responsive web application designed specifically to help **Kate** master and pass the **Certified Marketing Management Specialist (CMMS)® Examination (2026 Review Edition)** administered by **CPACE Philippines**.

Now updated with **PostgreSQL + Drizzle ORM** backend persistence, fully compatible with local execution and instant deployment to **Vercel Serverless Functions**.

---

## 🌟 Key Features

### 1. 🔀 True Question & Choice Randomization Every Time
- Every exam or practice session uses a randomized **Fisher-Yates shuffle** for both the question sequence and choices ($A, B, C, D$).
- Options are reshuffled on each attempt while strictly preserving correct answer validation, preventing rote memorization.

### 2. 🗄️ Hybrid Database Persistence (PostgreSQL Sync + Local Fallback)
- **Vercel / Serverless Ready**: Connects directly to a remote PostgreSQL database using **Drizzle ORM** with **SSL validation** and **PgBouncer connection pooler compatibility**.
- **Graceful Offline Mode**: If the database is offline or firewall-blocked, the app automatically runs in local offline mode using `localStorage` and local assets. A status chip in the top navbar instantly indicates whether Kate is in `🟢 PostgreSQL Online` or `🟡 Local Mode`.
- **Progress Syncing**: Synergizes Kate's daily streaks, bookmarked questions, and wrong answers between PostgreSQL and local browser storage.

### 3. 🎯 Rich Exam & Study Modes
- 📅 **Daily CMMS Challenge (25 Questions)**: Daily randomized challenge with a streak tracker (`🔥`).
- ⏱️ **Official Timed Mock Simulator (25 / 50 / 75 / 100 Questions)**: Timer countdown, question palette, flag for review, and option strike-through tools.
- 📂 **Topic-by-Topic Drill**: Practice questions domain-by-domain.
- ❌ **Missed Questions Vault**: Automatically drills Kate on questions she answered incorrectly.
- ⭐ **Bookmarked Questions**: Bookmark tricky questions for quick pre-exam review.
- 🗂️ **Interactive 3D Flashcards**: Flip cards for core marketing terms and definitions.
- 📖 **Study Cheatsheet**: Framework summaries (Ansoff, BCG, GE, 7Ps, AIDA, SERVQUAL, and calculations).
- 🏆 **Certificate of Mastery**: Passing scores (75%+) generate a beautiful, printable Certificate of Readiness.

---

## 💻 Local Development & Database Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Push the Schema to PostgreSQL**:
   Make sure the `.env` file contains your connection string, then run:
   ```bash
   npm run db:push
   ```
3. **Seed the Question Bank**:
   Load all 148+ comprehensive questions into the database:
   ```bash
   npm run db:seed
   ```
4. **Run the Local Dev Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to access the application.

---

## 🚀 Vercel Production Deployment

### Step 1: Push Code to Git
Initialize a git repository and push your project to GitHub/GitLab.

### Step 2: Import Project to Vercel
1. Go to your [Vercel Dashboard](https://vercel.com) and click **Add New... ➔ Project**.
2. Select your repository and import it.
3. Vercel automatically detects the serverless backend (`api/` routes) and front-end static files.

### Step 3: Add Database Environment Variable
In Vercel's Project Settings, add the following environment variable:
- **Key**: `DATABASE_URL`
- **Value**: `postgresql://postgres:kateprepforexam@160.187.220.40:5433/cmms?sslmode=require`

Click **Deploy** and your live exam portal is online!
