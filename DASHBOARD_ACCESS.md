# Admin Dashboard Access Guide

## Isolated Dashboard URL

The admin dashboard has been isolated from the store and is now accessible only via direct URL:

**Dashboard URL:** `http://localhost:3000/dashboard` (development) or `https://yourdomain.com/dashboard` (production)

## Access Instructions

### Direct Access
1. Navigate directly to: `/dashboard`
2. You will be redirected to the login page if not authenticated
3. Enter your admin credentials to access the dashboard

### Login Credentials
- **Email:** admin@example.com (or your configured admin email)
- **Password:** Your admin password

## Important Notes

⚠️ **The dashboard is now completely isolated from the store:**
- No navigation links in the store header
- No navigation links in the store footer
- No mobile menu links to the dashboard
- Access is only possible via direct URL entry

## Dashboard Features

All dashboard features remain fully functional and connected to the store:

✅ **Product Management** - Add, edit, delete products
✅ **Order Management** - View and manage customer orders
✅ **Payment Settings** - Configure payment methods
✅ **Author Settings** - Manage author profile
✅ **Social Media Settings** - Configure social media links
✅ **Sidebar Ads Management** - Manage advertisements
✅ **Messages** - View customer messages
✅ **Backup & Restore** - Backup and restore database

## Store Connection

The dashboard maintains full connection with the store through:
- Shared Prisma database
- Shared authentication system
- Shared API routes
- Real-time data synchronization

## Security

- Session-based authentication with JWT tokens
- Sessions expire after 7 days
- Protected routes require valid authentication
- Automatic redirect to login for unauthorized access
