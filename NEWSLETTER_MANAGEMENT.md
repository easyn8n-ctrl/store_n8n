# Newsletter Subscribers Management

## Overview
The newsletter subscription feature allows visitors to subscribe via the footer form. All subscriber emails are saved to the database and can be managed from the admin dashboard.

## How It Works

### Frontend (Footer Form)
1. Visitors enter their email in the newsletter form located in the footer
2. The form submits to `/api/newsletter` endpoint
3. User receives success/error notification
4. Email is stored in the `Newsletter` table in the database

### Backend Storage
**Database Table:** `Newsletter`

**Schema:**
```prisma
model Newsletter {
  id          String   @id @default(cuid())
  email       String   @unique
  isActive    Boolean  @default(true)
  subscribedAt DateTime @default(now())
}
```

**Location:** `db/custom.db` (SQLite database)

### API Endpoints

#### POST /api/newsletter
Subscribe a new email address:
- Validates email format
- Checks for duplicate subscriptions
- Re-activates previously unsubscribed emails
- Returns success/error message

#### GET /api/newsletter
Get all active subscribers (admin use only):
- Returns list of active subscribers
- Includes email and subscription date
- Sorted by newest first

## Admin Dashboard Access

### Location
Navigate to: **`/dashboard/newsletter`**

Direct URL: `http://localhost:3000/dashboard/newsletter`

### Features

1. **Subscriber Statistics**
   - Total Subscribers count
   - Active Subscribers count

2. **Subscriber List**
   - View all subscriber emails
   - See subscription dates with timestamps
   - Status indicator (Active)

3. **Export Functionality**
   - Export all subscribers to CSV
   - Includes email and subscription date
   - Automatically downloads as `newsletter-subscribers-YYYY-MM-DD.csv`

## Data Management

### Where Emails Are Stored
- **Database File:** `s:\SIMPLE\final store\db\custom.db`
- **Table:** `Newsletter`
- **Fields:**
  - `id`: Unique identifier
  - `email`: Subscriber's email (unique)
  - `isActive`: Subscription status (true/false)
  - `subscribedAt`: Date and time of subscription

### Viewing Database Directly
You can view the database directly using:
1. DB Browser for SQLite
2. VS Code SQLite extension
3. Any SQLite client

**Path:** `s:\SIMPLE\final store\db\custom.db`

**Query to view subscribers:**
```sql
SELECT * FROM Newsletter ORDER BY subscribedAt DESC;
```

## Testing

### Test Subscription
1. Go to the homepage
2. Scroll to the footer
3. Enter an email in the "Newsletter" section
4. Click subscribe
5. Check dashboard at `/dashboard/newsletter`

### Verify in Database
```sql
-- Count total subscribers
SELECT COUNT(*) FROM Newsletter;

-- View recent subscribers
SELECT * FROM Newsletter 
ORDER BY subscribedAt DESC 
LIMIT 10;
```

## Security Notes
- Only authenticated admins can access the newsletter page
- Email addresses are stored in lowercase to prevent duplicates
- Duplicate submissions are handled gracefully
- Failed requests return appropriate error messages
