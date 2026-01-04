# Google OAuth Setup Guide

Follow these steps to set up Google OAuth credentials for your email sender:

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top
3. Click **"New Project"**
4. Enter a project name (e.g., "Email Sender")
5. Click **"Create"**

## Step 2: Enable Gmail API

1. In your project, go to **"APIs & Services"** > **"Library"**
2. Search for **"Gmail API"**
3. Click on it and press **"Enable"**

## Step 3: Create OAuth 2.0 Credentials

1. Go to **"APIs & Services"** > **"Credentials"**
2. Click **"+ CREATE CREDENTIALS"** at the top
3. Select **"OAuth client ID"**
4. If prompted, configure the OAuth consent screen first:

   - Choose **"External"** (unless you have a Google Workspace)
   - Fill in the required fields:
     - App name: "Email Sender" (or any name)
     - User support email: Your email
     - Developer contact: Your email
   - Click **"Save and Continue"**
   - On Scopes page, click **"Save and Continue"**
   - On Test users page, add your email address
   - Click **"Save and Continue"**
   - Review and go back to dashboard

5. Back to creating OAuth client ID:

   - Application type: Select **"Desktop app"**
   - Name: "Email Sender Client" (or any name)
   - Click **"Create"**

6. A popup will appear with your credentials. **Download the JSON file** or copy the credentials.

## Step 4: Save Credentials

1. The downloaded file will be named something like `client_secret_xxxxx.json`
2. Rename it to `credentials.json` and place it in your project root directory
3. The file should look like this:

```json
{
  "installed": {
    "client_id": "your-client-id.apps.googleusercontent.com",
    "project_id": "your-project-id",
    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
    "token_uri": "https://oauth2.googleapis.com/token",
    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
    "client_secret": "your-client-secret",
    "redirect_uris": ["http://localhost"]
  }
}
```

## Step 5: First Run Authorization

1. Run your application: `node mailer.js`
2. You'll see a URL in the console - copy and paste it into your browser
3. Sign in with the Google account you want to send emails from
4. You may see a warning about the app not being verified - click **"Advanced"** > **"Go to [App Name] (unsafe)"**
5. Click **"Allow"** to grant permissions
6. Copy the authorization code from the browser
7. Paste it back into the terminal when prompted
8. The app will create a `token.json` file automatically

## Step 6: Update Email Recipient

Before running, update the recipient email in `mailer.js`:

- Line 53: Change `"To: recipient@example.com"` to your actual recipient email

## Troubleshooting

- **"redirect_uri_mismatch"**: Make sure your OAuth client is set to "Desktop app" type
- **"access_denied"**: Make sure you added your email as a test user in the OAuth consent screen
- **Token expires**: The token should auto-refresh, but if issues persist, delete `token.json` and re-authorize

## Security Note

- **Never commit `credentials.json` or `token.json` to version control!**
- Add them to `.gitignore` if you're using Git
