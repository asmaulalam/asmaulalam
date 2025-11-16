# Data Entry Portal - Google Sheets Integration

A modern web application for data entry that connects directly to Google Sheets. Users sign in with their Google account and submit form data that is automatically saved to a Google Spreadsheet.

## Features

- 🔐 **Google OAuth 2.0 Authentication** - Secure sign-in with Google accounts
- 📊 **Google Sheets Integration** - Data automatically saved to your spreadsheet
- ✨ **Modern UI** - Beautiful, responsive design with Tailwind CSS
- ✅ **Form Validation** - Client-side validation for all required fields
- 🔔 **Real-time Feedback** - Success and error notifications
- 📱 **Fully Responsive** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS 3.4
- **Authentication**: Google OAuth 2.0
- **API**: Google Sheets API v4
- **State Management**: React Hooks

## Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- A Google account
- Access to Google Cloud Console

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Google Cloud Console Setup

#### Step 2.1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Enter a project name (e.g., "Data Entry Portal")
4. Click "Create"

#### Step 2.2: Enable Google Sheets API

1. In your project, go to "APIs & Services" → "Library"
2. Search for "Google Sheets API"
3. Click on it and press "Enable"

#### Step 2.3: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth client ID"
3. If prompted, configure the OAuth consent screen:
   - Choose "External" user type
   - Fill in required fields (App name, User support email, Developer contact)
   - Add scopes: `https://www.googleapis.com/auth/spreadsheets`
   - Add test users (your email address)
   - Click "Save and Continue"
4. Back to "Create OAuth client ID":
   - Application type: "Web application"
   - Name: "Data Entry Portal"
   - Authorized JavaScript origins: Add `http://localhost:5173`
   - Click "Create"
5. Copy the **Client ID** (you'll need this for the .env file)

#### Step 2.4: Create API Key

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "API Key"
3. Click "Restrict Key" (recommended):
   - Under "API restrictions", select "Restrict key"
   - Choose "Google Sheets API"
   - Click "Save"
4. Copy the **API Key**

### 3. Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com/)
2. Create a new spreadsheet
3. Name it (e.g., "Data Entry Portal")
4. Copy the **Spreadsheet ID** from the URL:
   - URL format: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
   - Copy the `SPREADSHEET_ID` part
5. **Important**: Share the spreadsheet with your Google account email (the one you'll use to sign in)

### 4. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and fill in your credentials:
   ```env
   VITE_GOOGLE_CLIENT_ID=your_client_id_here.apps.googleusercontent.com
   VITE_GOOGLE_API_KEY=your_api_key_here
   VITE_SPREADSHEET_ID=your_spreadsheet_id_here
   ```

### 5. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Usage

1. **Sign In**: Click the "Sign in with Google" button
2. **Authorize**: Grant the necessary permissions to the application
3. **Fill Form**: Complete the data entry form with:
   - Full Name (required)
   - Email Address (required)
   - Phone Number (required)
   - Company Name (optional)
   - Message (required)
4. **Submit**: Click "Submit Data" to save to Google Sheets
5. **Verify**: Check your Google Sheet to see the new entry

## Form Fields

The application collects the following data:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| Timestamp | Auto | Yes | Automatically added when data is submitted |
| Name | Text | Yes | Full name of the person |
| Email | Email | Yes | Valid email address |
| Phone | Tel | Yes | Phone number (any format) |
| Company | Text | No | Company or organization name |
| Message | Textarea | Yes | Message or additional information |

## Project Structure

```
/vercel/sandbox/
├── src/
│   ├── components/
│   │   ├── GoogleAuth.jsx      # Google sign-in component
│   │   ├── Header.jsx           # Application header with user info
│   │   └── DataEntryForm.jsx    # Main data entry form
│   ├── utils/
│   │   └── googleSheets.js      # Google Sheets API integration
│   ├── App.jsx                  # Main application component
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global styles with Tailwind
├── index.html                   # HTML template
├── .env.example                 # Environment variables template
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # Tailwind CSS configuration
├── vite.config.js               # Vite configuration
└── README.md                    # This file
```

## Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Deployment Notes

When deploying to production:

1. Update the authorized JavaScript origins in Google Cloud Console with your production URL
2. Update the `.env` file with production credentials
3. Ensure your Google Sheet is shared with the appropriate accounts
4. Consider implementing rate limiting and additional security measures

## Troubleshooting

### "Configuration Required" Error
- Make sure you've created the `.env` file with all required credentials
- Verify that your Client ID is correct and includes `.apps.googleusercontent.com`
- Restart the development server after changing `.env`

### "Failed to save data" Error
- Check that the Spreadsheet ID is correct
- Verify that the Google Sheet is shared with your Google account
- Ensure the Google Sheets API is enabled in your Google Cloud project
- Check browser console for detailed error messages

### Authentication Issues
- Verify that `http://localhost:5173` is added to authorized JavaScript origins
- Clear browser cache and cookies
- Try signing in with an incognito/private window
- Make sure you're using a test user if your OAuth app is not published

### API Quota Exceeded
- Google Sheets API has usage limits
- Check your quota in Google Cloud Console
- Consider implementing caching or batching for high-volume applications

## Security Considerations

- Never commit your `.env` file to version control
- Keep your API keys and Client ID secure
- Regularly rotate your API keys
- Use environment-specific credentials for development and production
- Implement proper access controls on your Google Sheets
- Consider adding CAPTCHA for public-facing forms

## License

MIT

## Support

For issues and questions:
- Check the troubleshooting section above
- Review Google Cloud Console documentation
- Check browser console for error messages
