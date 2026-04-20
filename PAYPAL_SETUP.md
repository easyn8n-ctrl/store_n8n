# PayPal Integration Setup Guide

## Overview
PayPal payment gateway has been successfully integrated into your store. This guide will help you configure and test PayPal payments.

## Files Created

### API Routes
1. **`/api/paypal/checkout`** - Creates PayPal orders
2. **`/api/paypal/webhook`** - Handles PayPal webhook events
3. **`/api/paypal/success`** - Handles successful payment redirects

### Updated Files
1. **`/checkout`** - Added PayPal payment option
2. **`/success`** - Added PayPal success message

## Setup Instructions

### Step 1: Create PayPal Developer Account

1. Go to [PayPal Developer](https://developer.paypal.com/)
2. Log in with your PayPal account or create one
3. Navigate to **Dashboard** > **Apps & Credentials**

### Step 2: Create PayPal App

1. Click **Create App**
2. Name your app (e.g., "N8N Store")
3. Select **Sandbox** for testing or **Live** for production
4. Click **Create App**

### Step 3: Get Your Credentials

After creating the app, you'll see:
- **Client ID** (copy this)
- **Client Secret** (click "Show" to copy)

### Step 4: Configure Environment Variables

Add these to your `.env` file:

```env
# For Sandbox (Testing)
PAYPAL_CLIENT_ID=your_sandbox_client_id
PAYPAL_CLIENT_SECRET=your_sandbox_client_secret
PAYPAL_SANDBOX=true

# For Live (Production) - uncomment these
# PAYPAL_CLIENT_ID=your_live_client_id
# PAYPAL_CLIENT_SECRET=your_live_client_secret
# PAYPAL_SANDBOX=false
```

### Step 5: Set Up Webhook

PayPal webhooks notify your server when payments are completed.

#### For Local Development (Testing):
You'll need to expose your local server using ngrok or similar:

1. Install ngrok: `npm install -g ngrok`
2. Start your dev server: `npm run dev`
3. In another terminal: `ngrok http 3000`
4. Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)

#### For Production:
Use your actual domain URL.

#### Create Webhook in PayPal Dashboard:

1. Go to your PayPal App in the Dashboard
2. Scroll to **Webhooks** section
3. Click **Add Webhook**
4. Enter Webhook URL:
   - Sandbox: `https://your-domain.com/api/paypal/webhook`
   - Or ngrok: `https://abc123.ngrok.io/api/paypal/webhook`
5. Select these events:
   - ✅ `PAYMENT.CAPTURE.COMPLETED`
   - ✅ `PAYMENT.CAPTURE.DENIED`
   - ✅ `CHECKOUT.ORDER.APPROVED`
6. Click **Save**
7. Copy the **Webhook ID** and add to `.env`:

```env
PAYPAL_WEBHOOK_ID=your_webhook_id_here
```

### Step 6: Test PayPal Payment

1. Start your development server
2. Add a product to cart
3. Go to checkout
4. Select **PayPal** as payment method
5. Click **Pay Now**
6. You'll be redirected to PayPal sandbox
7. Log in with a **PayPal Sandbox Test Account**
   - Create test accounts at: https://developer.paypal.com/dashboard/accounts
8. Complete the payment
9. You'll be redirected back to the success page

## PayPal Sandbox Test Accounts

Create test accounts in PayPal Developer Dashboard:

1. Go to **Dashboard** > **Accounts** (under Sandbox)
2. Click **Create Account**
3. Choose account type:
   - **Personal** - For buyers
   - **Business** - For merchants (you)
4. Set starting balance and credentials

### Default Sandbox Credentials:
- Email: (shown in dashboard)
- Password: (shown in dashboard)

## Admin Panel Configuration

You can also configure PayPal through the admin panel:

1. Login to admin: `/admin`
2. Go to **Payment Settings**
3. Click **PayPal** tab
4. Enable PayPal
5. Enter Client ID and Client Secret
6. Toggle Sandbox Mode
7. Click **Save Settings**

## Payment Flow

```
1. Customer adds products to cart
2. Goes to /checkout
3. Selects PayPal payment method
4. Clicks "Pay Now"
5. Frontend calls POST /api/paypal/checkout
6. Backend creates PayPal order
7. Customer redirected to PayPal
8. Customer logs in and approves payment
9. PayPal redirects to /api/paypal/success
10. Backend captures payment
11. Webhook receives PAYMENT.CAPTURE.COMPLETED
12. Order created in database
13. Customer redirected to /success?paypal=1
```

## Webhook Events Handled

- ✅ `PAYMENT.CAPTURE.COMPLETED` - Creates order in database
- ✅ `PAYMENT.CAPTURE.DENIED` - Logs failed payment
- ✅ `PAYMENT.CAPTURE.DECLINED` - Logs declined payment
- ✅ `CHECKOUT.ORDER.APPROVED` - Logs order approval

## Troubleshooting

### Issue: "PayPal payment is not configured"
**Solution**: Check that `PAYPAL_CLIENT_ID` and `PAYPAL_CLIENT_SECRET` are set in `.env`

### Issue: Webhook not receiving events
**Solution**: 
1. Verify webhook URL is correct
2. Check webhook is enabled in PayPal dashboard
3. For local dev, ensure ngrok is running
4. Check server logs for errors

### Issue: Payment completed but order not created
**Solution**:
1. Check webhook logs in PayPal dashboard
2. Verify webhook events are selected
3. Check application logs for errors
4. Ensure database is accessible

### Issue: Redirect fails after payment
**Solution**:
1. Verify `NEXT_PUBLIC_BASE_URL` is correct
2. Check `/api/paypal/success` route exists
3. Check browser console for errors

## Security Notes

- ✅ Client Secret is encrypted in database
- ✅ Rate limiting enabled (10 requests/minute)
- ✅ Product prices verified from database
- ✅ Duplicate order prevention
- ✅ Input validation on all fields

## Production Checklist

Before going live:

- [ ] Replace Sandbox credentials with Live credentials
- [ ] Set `PAYPAL_SANDBOX=false`
- [ ] Create Live webhook in PayPal dashboard
- [ ] Update webhook URL to production domain
- [ ] Test with real PayPal account (small amount)
- [ ] Set strong `ENCRYPTION_KEY`
- [ ] Monitor webhook delivery in PayPal dashboard
- [ ] Set up error logging/monitoring

## Support

For PayPal-specific issues:
- [PayPal Developer Docs](https://developer.paypal.com/docs/)
- [PayPal API Reference](https://developer.paypal.com/docs/api/orders/v2/)
- [PayPal Community](https://www.paypal-community.com/)

For store issues:
- Check application logs
- Review webhook events in PayPal dashboard
- Test with PayPal sandbox first
