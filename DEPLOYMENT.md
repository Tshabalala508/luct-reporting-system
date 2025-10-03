# Deployment Guide for LUCT Reporting Portal

## GitHub Repository Setup

1. Create a new repository on GitHub:
   - Go to https://github.com/new
   - Repository name: `luct-reporting-portal`
   - Make it public or private as needed
   - Do NOT initialize with README, .gitignore, or license

2. Push the code to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/luct-reporting-portal.git
   git branch -M main
   git push -u origin main
   ```

## Hosting Options

### Option 1: Railway (Recommended for Full-Stack Apps)

Railway provides free tier with MySQL database.

1. Sign up at https://railway.app
2. Create a new project
3. Connect your GitHub repository
4. Railway will auto-detect and deploy both frontend and backend
5. Add MySQL database in Railway dashboard
6. Update environment variables in Railway:
   - `DB_HOST`
   - `DB_USER`
   - `DB_PASSWORD`
   - `DB_NAME`
   - `JWT_SECRET`

### Option 2: Render

Render supports full-stack deployments.

1. Sign up at https://render.com
2. Create a Web Service for the backend (Node.js)
3. Create a Static Site for the frontend (React)
4. Add MySQL database (or use external MySQL)
5. Set environment variables

### Option 3: Heroku

1. Sign up at https://heroku.com
2. Install Heroku CLI
3. Create apps:
   ```bash
   heroku create luct-portal-backend
   heroku create luct-portal-frontend
   ```
4. Add ClearDB MySQL add-on to backend app
5. Deploy backend first, then frontend

## Environment Variables

Create a `.env` file in the server directory with:

```env
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=luct_reporting_system
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

## Production Build

### Backend
```bash
cd server
npm run build  # if you have build script
```

### Frontend
```bash
cd client
npm run build
```

## Database Setup for Production

1. Create MySQL database on your hosting platform
2. Run the schema.sql file to create tables
3. Run the initDatabase.js script to populate initial data

## Submission Links

After deployment, submit these links to the classroom:
- GitHub Repository: https://github.com/YOUR_USERNAME/luct-reporting-portal
- Live Application: YOUR_HOSTING_URL

## Troubleshooting

- Ensure all environment variables are set correctly
- Check database connection in production
- Verify CORS settings for frontend-backend communication
- Test all user roles and functionalities
