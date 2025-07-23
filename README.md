# 🔖 Next.js Bookmarks App

A simple full-stack application built with **Next.js 14 App Router**, **Drizzle ORM**, **Auth.js**, and **PostgreSQL** to allow users to log in and save personal bookmarks securely.

---

## 🧰 Tech Stack

- **Framework:** [Next.js 14 (App Router)](https://nextjs.org/)
- **ORM:** [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication:** [Auth.js](https://authjs.dev/) (formerly NextAuth.js)
- **Database:** PostgreSQL (via [pg](https://node-postgres.com/))
- **Adapter:** [@auth/drizzle-adapter](https://authjs.dev/reference/adapter/drizzle)

---

## 📁 Folder Structure

```bash
client/
│
├── app/
│   └── dashboard/             # Protected dashboard with bookmarks
│       └── page.tsx           # Displays and handles bookmarks
│       └── actions.ts         # Server actions (e.g. addBookmark)
│
├── db/
│   ├── schema.ts              # Drizzle schema (bookmarks table)
│   └── index.ts               # DB client setup
│
├── lib/
│   └── auth.ts                # Auth.js configuration
│
├── .env.local                 # Environment variables
├── README.md                  # Project documentation
```

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/nextjs-bookmarks-app.git
cd nextjs-bookmarks-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file and fill in the values:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
NEXTAUTH_SECRET=your_super_secret_string
NEXTAUTH_URL=http://localhost:3000
```

> 💡 You can generate `NEXTAUTH_SECRET` using:  
> `openssl rand -base64 32`

---

### 4. Push schema to your database

```bash
npx drizzle-kit push
```

> Ensure your database is running and accessible via `DATABASE_URL`.

---

### 5. Run the development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 🧪 Features

- 🔐 GitHub OAuth Login via Auth.js
- 📄 Server Actions for secure form handling
- 🔗 Add, view personal bookmarks
- 🧱 Drizzle migration and schema typing
- 🐘 PostgreSQL for data persistence

---

## 🔧 TODO / Improvements

- [ ] Bookmark deletion and editing
- [ ] Custom form validation
- [ ] UI feedback (e.g. success toast)
- [ ] Tags or categories for bookmarks

---

## 🪪 License

MIT License.  
© 2025 [Your Name]