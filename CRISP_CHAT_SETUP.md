# Crisp Chat Setup Guide for Market8 LTD

## Overview
Crisp Chat is now integrated into your Market8 LTD website. This guide will help you activate and configure it for real-time customer engagement and lead conversion.

## Step 1: Create a Crisp Account

1. Visit [https://crisp.chat](https://crisp.chat)
2. Click **"Sign Up"** or **"Start Free"**
3. Fill in your business details:
   - **Email**: Your business email
   - **Password**: Create a strong password
   - **Business Name**: Market8 LTD
4. Click **"Create Account"**

## Step 2: Get Your Website ID

1. After signing up, you'll be taken to the Crisp Dashboard
2. In the left sidebar, click **"Website"** or **"Settings"**
3. Look for **"Website ID"** or **"Identifier"** — it will be a unique string (e.g., `abc123def456`)
4. Copy this ID

## Step 3: Update the Website ID in Your Code

The Crisp Chat script is already integrated into your website. You just need to update the Website ID:

**File to edit**: `client/index.html`

Find this line:
```html
window.CRISP_WEBSITE_ID = "market8-ltd";
```

Replace `"market8-ltd"` with your actual Crisp Website ID:
```html
window.CRISP_WEBSITE_ID = "YOUR_CRISP_WEBSITE_ID";
```

Example:
```html
window.CRISP_WEBSITE_ID = "abc123def456";
```

## Step 4: Customize Chat Widget Settings (Optional)

In the Crisp Dashboard, you can customize:

### Appearance
- **Chat Color**: Set to amber (#E8A020) to match Market8 branding
- **Chat Position**: Bottom-right (default, already configured)
- **Chat Icon**: Upload Market8 logo or keep default

### Welcome Message
1. Go to **Settings** → **Chat Appearance**
2. Set a custom welcome message, e.g.:
   ```
   Welcome to Market8 LTD! 👋
   
   We're here to help with any questions about our products or services. 
   For consumers or businesses — let's chat!
   ```

### Business Hours
1. Go to **Settings** → **Business Hours**
2. Set your availability (Monday–Friday 9 AM–6 PM, Saturday 10 AM–4 PM)
3. Enable "Offline Message" for when you're unavailable

### Auto-Responses
1. Go to **Settings** → **Automations**
2. Set up auto-replies for common questions:
   - "What are your business hours?"
   - "How do I place an order?"
   - "Do you offer wholesale pricing?"

## Step 5: Team Setup

1. Go to **Settings** → **Team**
2. Invite team members who will handle chat:
   - Add their email addresses
   - Assign roles (Agent, Manager, etc.)
3. They'll receive invitations to join your Crisp account

## Step 6: Test the Widget

1. Deploy your updated website
2. Visit your website in a browser
3. You should see the Crisp chat icon in the bottom-right corner
4. Click it to test the chat interface
5. Send a test message to verify it's working

## Step 7: Monitor & Optimize

### Dashboard Metrics
- **Conversations**: Track incoming chats
- **Response Time**: Monitor how quickly you respond
- **Satisfaction**: See visitor satisfaction ratings
- **Conversion**: Track which chats lead to conversions

### Best Practices for Lead Conversion

1. **Quick Response**: Respond within 2 minutes for best conversion
2. **Qualify Leads**: Ask about their needs (B2C vs B2B)
3. **Offer Value**: Share relevant product links or discounts
4. **Capture Contact Info**: Get email/phone before ending chat
5. **Follow Up**: Use Crisp's CRM to track conversations

### Sample Greeting Script
```
Agent: "Hi! Welcome to Market8 LTD. How can we help you today? 😊"

[If B2C]: "Looking for a specific product or have questions about our range?"

[If B2B]: "Are you interested in wholesale pricing or bulk orders?"
```

## Advanced Features

### Visitor Segmentation
The chat widget automatically tracks:
- Page visited
- Time on site
- Device type
- Location (if enabled)

This helps you understand visitor intent and respond appropriately.

### CRM Integration
Crisp has built-in CRM features:
- Save customer profiles
- Track conversation history
- Set follow-up reminders
- Export leads to CSV

### Integrations
Crisp can integrate with:
- **Slack**: Get chat notifications in Slack
- **Email**: Forward chats to your inbox
- **Zapier**: Connect to 1000+ apps
- **Webhooks**: Custom integrations

## Troubleshooting

### Chat widget not showing?
- Check that your Website ID is correct
- Clear browser cache and reload
- Check browser console for errors (F12 → Console)

### Messages not sending?
- Ensure you're logged into your Crisp Dashboard
- Check your internet connection
- Try a different browser

### Widget showing "Invalid website"?
- Your Website ID hasn't been registered yet
- Double-check the ID in `client/index.html`
- Verify it matches exactly in your Crisp Dashboard

## Support

- **Crisp Help Center**: [https://help.crisp.chat](https://help.crisp.chat)
- **Crisp Community**: [https://community.crisp.chat](https://community.crisp.chat)
- **Email Support**: support@crisp.chat

## Next Steps

1. ✅ Create Crisp account
2. ✅ Get your Website ID
3. ✅ Update `client/index.html` with your ID
4. ✅ Deploy the updated website
5. ✅ Customize chat settings in Crisp Dashboard
6. ✅ Invite team members
7. ✅ Start capturing leads!

---

**Estimated Setup Time**: 10–15 minutes

**Expected Impact**: 15–30% increase in lead capture from website visitors
