# Payment Integration — Razorpay

## Flow (target)

1. Customer selects plan → server creates `Order` + Razorpay order ID  
2. Client checkout with `RAZORPAY_KEY_ID` (public) only  
3. Server verifies signature on success callback  
4. Webhook updates `Payment` status  
5. Plan entitlements applied server-side — **never** from client-only success  

## Configuration

```env
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
```

Use test keys first. Route stub: `POST /api/payments/razorpay/order`.