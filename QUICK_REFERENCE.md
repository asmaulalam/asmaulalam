# Quick Reference Card

## 🚀 Quick Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 🔑 Environment Variables (.env)

```env
VITE_GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
VITE_GOOGLE_API_KEY=your_api_key
VITE_SPREADSHEET_ID=your_spreadsheet_id
```

## 🌐 Important URLs

| Purpose | URL |
|---------|-----|
| Development | http://localhost:5173 |
| Google Cloud Console | https://console.cloud.google.com/ |
| Google Sheets | https://sheets.google.com/ |
| API Library | https://console.cloud.google.com/apis/library |
| Credentials | https://console.cloud.google.com/apis/credentials |

## 📋 Setup Checklist

- [ ] Create Google Cloud Project
- [ ] Enable Google Sheets API
- [ ] Configure OAuth consent screen
- [ ] Create OAuth 2.0 Client ID
- [ ] Create API Key
- [ ] Create Google Sheet
- [ ] Copy Spreadsheet ID
- [ ] Create .env file
- [ ] Add all credentials to .env
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Test sign-in
- [ ] Test form submission

## 🔧 Common Issues & Quick Fixes

| Issue | Quick Fix |
|-------|-----------|
| "Configuration Required" | Create .env file with credentials |
| Can't sign in | Add http://localhost:5173 to authorized origins |
| "Failed to save data" | Check Spreadsheet ID and API key |
| Changes not showing | Restart dev server (Ctrl+C, then npm run dev) |
| Build errors | Run `npm install` again |

## 📁 Key Files

| File | Purpose |
|------|---------|
| `.env` | Your credentials (create from .env.example) |
| `src/App.jsx` | Main application logic |
| `src/components/GoogleAuth.jsx` | Sign-in component |
| `src/components/DataEntryForm.jsx` | Form component |
| `src/utils/googleSheets.js` | Google Sheets API calls |
| `README.md` | Full documentation |
| `SETUP_GUIDE.md` | Step-by-step setup |

## 🎨 Customization Quick Tips

### Change Colors
Edit Tailwind classes in components:
- `bg-blue-500` → `bg-purple-500`
- `text-blue-600` → `text-green-600`

### Add Form Field
1. Add to `formData` state in DataEntryForm.jsx
2. Add input field in JSX
3. Add to validation in `validateForm()`
4. Add to values array in googleSheets.js

### Change Form Layout
Modify grid classes:
- `grid-cols-1 md:grid-cols-2` → Change number of columns

## 📊 Google Sheet Structure

| Column A | Column B | Column C | Column D | Column E | Column F |
|----------|----------|----------|----------|----------|----------|
| Timestamp | Name | Email | Phone | Company | Message |

## 🔒 Security Reminders

- ✅ Never commit .env file
- ✅ Keep API keys secret
- ✅ Use environment-specific credentials
- ✅ Restrict API keys to specific APIs
- ✅ Only add necessary test users

## 📱 Testing Checklist

- [ ] Sign in works
- [ ] Form validation works
- [ ] Required fields show errors
- [ ] Email validation works
- [ ] Phone validation works
- [ ] Submit button shows loading state
- [ ] Success message appears
- [ ] Data appears in Google Sheet
- [ ] Sign out works
- [ ] Responsive on mobile
- [ ] Responsive on tablet

## 🎯 OAuth Scopes Required

```
https://www.googleapis.com/auth/spreadsheets
```

## 📦 Main Dependencies

```json
{
  "react": "^18.3.1",
  "vite": "^7.2.2",
  "tailwindcss": "3.4.1",
  "@react-oauth/google": "latest",
  "jwt-decode": "latest"
}
```

## 🔄 Typical Workflow

1. User opens app → Configuration check
2. User signs in → OAuth flow
3. User fills form → Client validation
4. User submits → API call to Google Sheets
5. Success → Notification shown
6. Data → Appears in spreadsheet

## 💡 Pro Tips

- Use Chrome DevTools (F12) to debug
- Check Console tab for errors
- Check Network tab for API calls
- Test with different Google accounts
- Keep Google Sheet open to see real-time updates
- Use incognito mode to test fresh sign-in

## 📞 Where to Get Help

1. **Setup issues** → SETUP_GUIDE.md
2. **How it works** → HOW_IT_WORKS.md
3. **Full docs** → README.md
4. **Project info** → PROJECT_SUMMARY.md
5. **Google errors** → Check Google Cloud Console logs

## ⚡ Performance Tips

- Keep form fields minimal
- Use production build for deployment
- Enable gzip compression on server
- Use CDN for static assets
- Monitor API quota usage

## 🎨 Color Palette Used

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Blue | #3b82f6 | Buttons, links |
| Secondary Purple | #8b5cf6 | Accents |
| Success Green | #10b981 | Success messages |
| Error Red | #ef4444 | Error messages |
| Gray | #6b7280 | Text, borders |

---

**Keep this file handy for quick reference!**
