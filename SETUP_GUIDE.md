# Quick Setup Guide - Data Entry Portal

This guide will help you set up the Google Sheets Data Entry Portal in under 10 minutes.

## 📋 What You'll Need

- A Google account
- 10 minutes of your time
- This application already installed

## 🚀 Quick Start (Step-by-Step)

### Step 1: Create Google Cloud Project (2 minutes)

1. Open [Google Cloud Console](https://console.cloud.google.com/)
2. Click the project dropdown at the top
3. Click "NEW PROJECT"
4. Enter project name: `Data Entry Portal`
5. Click "CREATE"
6. Wait for the project to be created (notification will appear)

### Step 2: Enable Google Sheets API (1 minute)

1. Make sure your new project is selected
2. Click the hamburger menu (☰) → "APIs & Services" → "Library"
3. In the search box, type: `Google Sheets API`
4. Click on "Google Sheets API"
5. Click the blue "ENABLE" button
6. Wait for it to enable

### Step 3: Configure OAuth Consent Screen (2 minutes)

1. Go to "APIs & Services" → "OAuth consent screen"
2. Select "External" user type
3. Click "CREATE"
4. Fill in the required fields:
   - **App name**: `Data Entry Portal`
   - **User support email**: Select your email
   - **Developer contact**: Enter your email
5. Click "SAVE AND CONTINUE"
6. On "Scopes" page, click "ADD OR REMOVE SCOPES"
7. Search for and select: `https://www.googleapis.com/auth/spreadsheets`
8. Click "UPDATE" then "SAVE AND CONTINUE"
9. On "Test users" page, click "ADD USERS"
10. Enter your email address
11. Click "ADD" then "SAVE AND CONTINUE"

### Step 4: Create OAuth 2.0 Client ID (2 minutes)

1. Go to "APIs & Services" → "Credentials"
2. Click "CREATE CREDENTIALS" → "OAuth client ID"
3. Select "Web application"
4. Name: `Data Entry Portal Web Client`
5. Under "Authorized JavaScript origins", click "ADD URI"
6. Enter: `http://localhost:5173`
7. Click "CREATE"
8. **IMPORTANT**: Copy the "Client ID" (looks like: `xxxxx.apps.googleusercontent.com`)
9. Save it somewhere - you'll need it soon!

### Step 5: Create API Key (1 minute)

1. Still in "Credentials", click "CREATE CREDENTIALS" → "API key"
2. An API key will be created
3. Click "RESTRICT KEY" (recommended for security)
4. Under "API restrictions":
   - Select "Restrict key"
   - Check "Google Sheets API"
5. Click "SAVE"
6. **IMPORTANT**: Copy the API key
7. Save it somewhere safe

### Step 6: Create Your Google Sheet (1 minute)

1. Open [Google Sheets](https://sheets.google.com/)
2. Click the "+" button to create a new spreadsheet
3. Name it: `Data Entry Portal`
4. Look at the URL in your browser. It looks like:
   ```
   https://docs.google.com/spreadsheets/d/COPY_THIS_PART/edit
   ```
5. **IMPORTANT**: Copy the long ID between `/d/` and `/edit`
6. This is your Spreadsheet ID - save it!

### Step 7: Configure the Application (1 minute)

1. In your project folder, find the file `.env.example`
2. Copy it and rename the copy to `.env`
3. Open `.env` in a text editor
4. Fill in the three values you saved:
   ```env
   VITE_GOOGLE_CLIENT_ID=paste_your_client_id_here
   VITE_GOOGLE_API_KEY=paste_your_api_key_here
   VITE_SPREADSHEET_ID=paste_your_spreadsheet_id_here
   ```
5. Save the file

### Step 8: Start the Application

1. Open a terminal in the project folder
2. If the server is already running, stop it (Ctrl+C)
3. Start it again:
   ```bash
   npm run dev
   ```
4. Open your browser to: `http://localhost:5173`

## ✅ Testing Your Setup

1. You should see a "Sign in with Google" button
2. Click it and sign in with your Google account
3. Grant the requested permissions
4. You should see the data entry form
5. Fill out the form and click "Submit Data"
6. Check your Google Sheet - you should see a new row with your data!

## 🎉 Success!

Your Data Entry Portal is now connected to Google Sheets!

## 🔧 Troubleshooting

### "Configuration Required" still showing
- Make sure the `.env` file is in the root folder (same level as `package.json`)
- Check that all three values are filled in correctly
- Restart the development server

### "Sign in failed" or authentication errors
- Verify `http://localhost:5173` is in authorized JavaScript origins
- Make sure you added yourself as a test user in OAuth consent screen
- Try clearing browser cookies and cache

### "Failed to save data"
- Check that the Spreadsheet ID is correct (no extra spaces)
- Make sure the Google Sheet exists and you can access it
- Verify Google Sheets API is enabled

### Still having issues?
- Check the browser console (F12) for error messages
- Verify all credentials are copied correctly (no extra spaces)
- Make sure you're using the same Google account for everything

## 📝 What Gets Saved to Google Sheets

Each form submission creates a new row with:
- **Timestamp**: When the form was submitted
- **Name**: Full name entered
- **Email**: Email address
- **Phone**: Phone number
- **Company**: Company name (if provided)
- **Message**: The message text

## 🔒 Security Notes

- Never share your `.env` file
- Never commit `.env` to Git (it's already in `.gitignore`)
- Keep your API keys secure
- Only share your Google Sheet with people who need access

## 🌐 Deploying to Production

When you're ready to deploy:

1. Update authorized JavaScript origins in Google Cloud Console with your production URL
2. Create a new `.env` file for production with the same credentials
3. Build the application: `npm run build`
4. Deploy the `dist/` folder to your hosting service

## 📚 Additional Resources

- [Google Cloud Console](https://console.cloud.google.com/)
- [Google Sheets API Documentation](https://developers.google.com/sheets/api)
- [OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)

---

**Need Help?** Check the main README.md for more detailed information.
