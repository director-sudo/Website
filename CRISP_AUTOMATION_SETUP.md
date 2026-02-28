# Crisp Chat Automation & Qualification Setup Guide

## Overview

This guide walks you through setting up automated Crisp Chat responses to qualify visitors as **B2C** (consumers) or **B2B** (businesses) customers. This automation will help segment leads, improve response quality, and increase conversion rates.

## Prerequisites

- ✅ Crisp account created and activated
- ✅ Website ID configured in `client/index.html`
- ✅ Chat widget visible on your website

## Part 1: Automated Welcome Message & Qualification

### Step 1: Set Up the Welcome Message

1. Log into your **Crisp Dashboard**
2. Go to **Settings** → **Chat Appearance** → **Welcome Message**
3. Enable "Custom Welcome Message"
4. Set the message to:

```
Welcome to Market8 LTD! 👋

Are you shopping for yourself or your business?
```

### Step 2: Create Qualification Triggers

Crisp Chat will automatically ask visitors to qualify themselves. Here's how to set it up:

1. Go to **Settings** → **Automations** → **Triggers**
2. Click **"Create a New Trigger"**
3. Set up the following trigger:

**Trigger Name:** "Initial Qualification"
**When:** Visitor opens chat
**Action:** Send message

**Message:**
```
Great! To better assist you, could you let me know:

Are you shopping for yourself (consumer) or for your business (wholesale/bulk)?

Just reply with "Consumer" or "Business" and I'll connect you with the right team! 😊
```

## Part 2: Automated Responses Based on Visitor Type

### For B2C (Consumer) Visitors

**Trigger Name:** "B2C Welcome & Product Info"
**When:** Message contains "consumer" OR "myself" OR "personal"
**Action:** Send message

**Message:**
```
Perfect! You're in the right place. 🛍️

We have a wide range of quality products available:
- Fast, tracked delivery nationwide
- Easy returns within 30 days
- Competitive pricing
- Secure checkout

What are you looking for today? Or would you like me to share some of our bestsellers?
```

### For B2B (Business) Visitors

**Trigger Name:** "B2B Welcome & Wholesale Info"
**When:** Message contains "business" OR "wholesale" OR "bulk" OR "company"
**Action:** Send message

**Message:**
```
Excellent! We'd love to work with you. 🤝

Market8 LTD offers:
- Competitive wholesale pricing
- Flexible payment terms
- Dedicated account manager
- Priority fulfillment
- Bulk order support

Tell me about your business and what you're looking to source. I'll get you connected with our B2B team!
```

## Part 3: Smart Routing Rules

### Step 1: Create Agent Groups

1. Go to **Settings** → **Team** → **Groups**
2. Create two groups:
   - **B2C Support Team** (for consumer inquiries)
   - **B2B Sales Team** (for business inquiries)

### Step 2: Set Up Routing Rules

1. Go to **Settings** → **Automations** → **Routing**
2. Create routing rules:

**Rule 1 - B2C Routing:**
- **Condition:** Conversation contains "consumer" OR "b2c" OR visitor came from consumer pages
- **Action:** Route to "B2C Support Team"
- **Priority:** High

**Rule 2 - B2B Routing:**
- **Condition:** Conversation contains "business" OR "b2b" OR "wholesale" OR "bulk"
- **Action:** Route to "B2B Sales Team"
- **Priority:** High

## Part 4: Automated Follow-Up Messages

### For Unanswered Chats

**Trigger Name:** "Offline Response"
**When:** Chat unanswered for 5 minutes
**Action:** Send message

**Message:**
```
Thanks for reaching out! Our team is currently offline, but we'll get back to you as soon as we're online.

In the meantime, feel free to:
- Browse our website
- Fill out the contact form for faster response
- Call us during business hours: +44 (0) 20 1234 5678

We typically respond within 24 hours. 😊
```

### For Abandoned Chats

**Trigger Name:** "Chat Abandoned - Follow Up"
**When:** Visitor leaves chat without message after 10 minutes
**Action:** Send message

**Message:**
```
We noticed you left without sending a message. 

No problem! If you have any questions, feel free to:
- Chat with us again anytime
- Email: hello@market8.co.uk
- Call: +44 (0) 20 1234 5678

We're here to help! 💬
```

## Part 5: FAQ Auto-Responses

Set up quick responses for common questions:

### Q: "What are your business hours?"

**Trigger Name:** "FAQ - Business Hours"
**When:** Message contains "hours" OR "open" OR "available"
**Action:** Send message

**Message:**
```
Our business hours are:
- Monday – Friday: 9:00 AM – 6:00 PM
- Saturday: 10:00 AM – 4:00 PM
- Sunday: Customer Support Only

We typically respond within 24 hours. What can I help you with?
```

### Q: "Do you offer free shipping?"

**Trigger Name:** "FAQ - Shipping"
**When:** Message contains "shipping" OR "delivery" OR "postage"
**Action:** Send message

**Message:**
```
Great question! We offer:
- Free shipping on orders over £50
- Standard delivery: 3-5 business days
- Express delivery: 1-2 business days
- Real-time tracking on all orders

For bulk/B2B orders, we offer custom shipping solutions. Want to know more?
```

### Q: "What's your return policy?"

**Trigger Name:** "FAQ - Returns"
**When:** Message contains "return" OR "refund" OR "exchange"
**Action:** Send message

**Message:**
```
We make returns easy! Here's our policy:
- 30-day returns on all products
- Free returns for defective items
- Simple process: just email us
- Refunds processed within 7 days

Need to start a return? Just let me know!
```

### Q: "Do you offer wholesale pricing?"

**Trigger Name:** "FAQ - Wholesale"
**When:** Message contains "wholesale" OR "bulk" OR "b2b" OR "business"
**Action:** Send message

**Message:**
```
Absolutely! We offer competitive wholesale pricing for businesses.

For bulk orders, we provide:
- Volume discounts
- Flexible payment terms
- Dedicated account manager
- Priority fulfillment

What volume are you looking at? I'll get you a custom quote!
```

## Part 6: Lead Capture Automation

### Automatic Email Capture

**Trigger Name:** "Capture Email"
**When:** First message received
**Action:** Send message

**Message:**
```
Before we continue, could you share your email so we can follow up if we get disconnected?

Just reply with your email address. 📧
```

## Part 7: Visitor Segmentation Data

The website now automatically tracks and sends to Crisp:

- **Visitor Type:** Consumer or Business
- **Page Visited:** Which section they came from
- **Form Interaction:** Whether they filled out the contact form
- **Enquiry Type:** The category of their inquiry
- **Company Name:** If provided
- **Contact Info:** Name and email from form submission

This data appears in the chat context, so your agents can see:
- Who the visitor is
- What they're interested in
- Whether they're B2C or B2B
- What they've already told you

## Part 8: Testing Your Automation

### Test B2C Flow

1. Open your website in a new browser (incognito mode)
2. Click the chat widget
3. Type: "I'm shopping for myself"
4. Verify you receive the B2C welcome message
5. Check that the conversation is tagged as "B2C" in Crisp Dashboard

### Test B2B Flow

1. Open your website in a new browser (incognito mode)
2. Click the chat widget
3. Type: "I need wholesale pricing"
4. Verify you receive the B2B welcome message
5. Check that the conversation is tagged as "B2B" in Crisp Dashboard

### Test Form Integration

1. Fill out the contact form with:
   - Name: "Test User"
   - Email: "test@example.com"
   - Type: "Business"
   - Message: "Testing form integration"
2. Submit the form
3. Check Crisp Dashboard for the visitor's email and name to appear in the chat context

## Part 9: Monitoring & Optimization

### Key Metrics to Track

1. **Response Time:** How quickly your team responds
2. **Conversion Rate:** % of chats that lead to sales
3. **Satisfaction Score:** Visitor ratings of support quality
4. **Segment Distribution:** % of B2C vs B2B inquiries
5. **Automation Effectiveness:** % of chats handled by automation

### Dashboard Reports

1. Go to **Analytics** → **Conversations**
2. Filter by:
   - **Segment:** B2C vs B2B
   - **Date Range:** Last 7/30 days
   - **Status:** Resolved, Unresolved, etc.

### Optimization Tips

1. **Response Time:** Aim for <2 minutes for best conversion
2. **Personalization:** Use visitor's name and company in responses
3. **Qualification:** Always confirm B2C vs B2B early
4. **Escalation:** Have clear rules for when to escalate to human agents
5. **Follow-up:** Use email follow-ups for leads that don't convert in chat

## Part 10: Integration with Your CRM

If you use a CRM (HubSpot, Pipedrive, etc.), you can integrate Crisp:

1. Go to **Settings** → **Integrations**
2. Search for your CRM
3. Connect your account
4. Map fields:
   - Crisp "visitor_type" → CRM "Lead Type"
   - Crisp "company" → CRM "Company"
   - Crisp "email" → CRM "Email"

This ensures every chat lead is automatically added to your CRM.

## Part 11: Team Training

### For B2C Support Agents

- Focus on product recommendations
- Emphasize ease of returns and fast shipping
- Offer quick solutions
- Use friendly, casual tone

### For B2B Sales Agents

- Focus on volume pricing and terms
- Emphasize reliability and scale
- Discuss account management
- Use professional tone
- Always ask about order volume

## Troubleshooting

### Automation not triggering?

- Check that keywords match exactly (case-insensitive)
- Verify trigger is enabled (toggle switch is ON)
- Test with exact keywords from the trigger

### Visitor not being routed correctly?

- Check routing rules are enabled
- Verify conditions match visitor's message
- Test with sample messages

### Email not being captured?

- Ensure visitor submits the contact form
- Check that email field is filled
- Verify Crisp integration is active

## Next Steps

1. ✅ Set up welcome message
2. ✅ Create qualification triggers
3. ✅ Set up B2C and B2B response flows
4. ✅ Create agent groups and routing rules
5. ✅ Add FAQ auto-responses
6. ✅ Test all automation flows
7. ✅ Train your team
8. ✅ Monitor performance
9. ✅ Optimize based on metrics

## Support

- **Crisp Automation Docs:** https://help.crisp.chat/en/article/how-to-use-automations-1ek2rvl/
- **Crisp Community:** https://community.crisp.chat
- **Email:** support@crisp.chat

---

**Expected Results:**
- 30-40% faster response time with automation
- 20-30% increase in lead qualification
- 15-25% improvement in conversion rate
- Better segmentation of B2C vs B2B leads
