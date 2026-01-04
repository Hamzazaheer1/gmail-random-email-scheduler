# Send Emails Randomly

A Node.js application that sends emails at random times throughout the day using Gmail API and Google OAuth 2.0.

## Features

- Sends emails at 4 random times between 9:00 AM and 6:00 PM daily
- Uses Google OAuth 2.0 for secure authentication
- Automatically regenerates random schedule every day at midnight
- Test mode available for quick verification

## Prerequisites

- Node.js (v14 or higher)
- A Google account with Gmail
- Google Cloud Project with Gmail API enabled

## Installation

1. Clone this repository:

```bash
git clone <your-repo-url>
cd send-emails-randomly
```

2. Install dependencies:

```bash
npm install
```

3. Set up Google OAuth credentials (see [SETUP.md](./SETUP.md) for detailed instructions):

   - Create a Google Cloud Project
   - Enable Gmail API
   - Create OAuth 2.0 credentials (Desktop app type)
   - Download credentials and save as `credentials.json` in the project root

4. Update the recipient email in `mailer.js`:
   - Line 61: Change `"To: recipient@example.com"` to your actual recipient email

## Usage

1. Run the application:

```bash
node mailer.js
```

2. On first run, you'll be prompted to authorize the application:

   - Copy the authorization URL from the console
   - Open it in your browser
   - Sign in with your Google account
   - Grant permissions
   - Copy the authorization code and paste it in the terminal

3. The application will:
   - Generate 4 random times for today
   - Schedule emails at those times
   - Regenerate schedule daily at midnight

## Test Mode

The application includes a test mode that sends a test email 2-3 minutes after startup. To enable/disable:

- Edit `mailer.js` line 10: `const TEST_MODE = true;` (or `false`)

## Security

⚠️ **IMPORTANT**: Never commit sensitive files to version control!

The following files are automatically ignored:

- `credentials.json` - Contains OAuth client credentials
- `token.json` - Contains OAuth access/refresh tokens

These files are listed in `.gitignore` and should never be shared publicly.

## Project Structure

```
send-emails-randomly/
├── mailer.js              # Main application file
├── credentials.json       # OAuth credentials (not in repo)
├── token.json            # OAuth tokens (not in repo)
├── credentials.json.example  # Example credentials file
├── package.json          # Node.js dependencies
├── SETUP.md              # Detailed setup instructions
└── README.md             # This file
```

## Dependencies

- `googleapis` - Google APIs client library
- `node-cron` - Task scheduler for cron-like functionality

## License

ISC

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure no secrets are committed
5. Submit a pull request

## Troubleshooting

See [SETUP.md](./SETUP.md) for troubleshooting tips related to OAuth setup.

For other issues:

- Check that `credentials.json` exists and is valid
- Verify `token.json` exists (created after first authorization)
- Ensure Gmail API is enabled in your Google Cloud Project
- Check that the recipient email is correct in `mailer.js`
