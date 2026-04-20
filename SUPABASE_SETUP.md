# Supabase Database Setup Guide 🚀

## ✅ Status: CONNECTED

Your store is now successfully connected to Supabase PostgreSQL database!

---

## 📊 Configuration Details

### Database Information
- **Provider**: PostgreSQL (via Supabase)
- **Host**: aws-1-ca-central-1.pooler.supabase.com
- **Database**: postgres
- **Schema**: public
- **Connection Pooling**: Enabled (Port 6543)
- **Direct Connection**: Enabled (Port 5432)

### Environment Variables
```env
# Connection Pooling (for regular queries)
DATABASE_URL="postgresql://postgres.pyareivqqkajiuceqiuh:***@aws-1-ca-central-1.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct Connection (for migrations only)
DIRECT_URL="postgresql://postgres.pyareivqqkajiuceqiuh:***@aws-1-ca-central-1.pooler.supabase.com:5432/postgres"
```

---

## 🗄️ Database Schema

### Tables Created:
✅ Product
✅ Review
✅ Order
✅ OrderItem
✅ Contact
✅ Announcement
✅ SidebarAd
✅ LimitedOffer
✅ SocialSettings
✅ AdminUser
✅ PaymentSettings
✅ AuthorSettings
✅ Newsletter
✅ Backup

### Schema File
Location: `prisma/schema.prisma`

---

## 🔄 Migration Commands

### Push Schema Changes (Development)
```bash
npm run db:push
```

### Create Migration (Production Ready)
```bash
npm run db:migrate
```

### Generate Prisma Client
```bash
npm run db:generate
```

### Reset Database (⚠️ Deletes All Data)
```bash
npm run db:reset
```

---

## 📈 Managing Your Database

### Via Supabase Dashboard
1. Go to: https://supabase.com/dashboard
2. Select your project
3. Navigate to:
   - **Table Editor**: View/edit data
   - **SQL Editor**: Run custom queries
   - **Database**: Manage schema and settings

### Via Prisma Studio
```bash
npx prisma studio
```
Opens a visual database browser at http://localhost:5555

---

## 🔐 Security Best Practices

### ✅ Current Setup
- Connection pooling enabled (better performance)
- Direct URL separated for migrations only
- Password URL-encoded (%23 for #)
- Using PostgreSQL (production-ready)

### 🔒 Recommendations
1. **Never commit `.env` file** to Git
2. **Rotate passwords** regularly in Supabase dashboard
3. **Enable Row Level Security (RLS)** if needed
4. **Use connection pooling** for production
5. **Backup regularly** via Supabase dashboard

---

## 📊 Database Performance

### Connection Pooling Benefits
- ✅ Faster query execution
- ✅ Better resource management
- ✅ Handles multiple concurrent users
- ✅ Automatic connection reuse

### Direct Connection Use Cases
- Database migrations
- Schema changes
- One-time operations
- Prisma db push/migrate

---

## 🛠️ Troubleshooting

### Connection Issues
```bash
# Test connection
npx prisma db pull

# Regenerate client
npm run db:generate

# Push schema again
npm run db:push
```

### Common Errors

**Error: "Database not found"**
- Check DATABASE_URL is correct
- Verify Supabase project is active

**Error: "Connection refused"**
- Check firewall settings
- Verify port numbers (6543 for pooling, 5432 for direct)

**Error: "Authentication failed"**
- Verify password is URL-encoded
- Check username format: `postgres.pyareivqqkajiuceqiuh`

---

## 📦 Data Migration

### From SQLite to Supabase (Completed ✅)
The migration has been completed successfully!

### Backup Data
```bash
# Via Supabase Dashboard
# Go to: Database → Backups → Create backup

# Via Prisma (export data)
npx prisma db pull
```

### Restore Data
```bash
# Via Supabase Dashboard
# Go to: Database → Backups → Restore

# Via Prisma (re-seed)
npm run seed
```

---

## 🌐 Production Deployment

### Environment Variables for Production
```env
DATABASE_URL=postgresql://...:6543/postgres?pgbouncer=true
DIRECT_URL=postgresql://...:5432/postgres
ADMIN_SESSION_SECRET=<generate-new-secret>
RESEND_API_KEY=<your-resend-key>
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

### Pre-deployment Checklist
- [ ] Set production DATABASE_URL
- [ ] Set production DIRECT_URL
- [ ] Run `npm run db:push` or `npm run db:migrate`
- [ ] Set ADMIN_SESSION_SECRET (new random value)
- [ ] Configure Resend API key
- [ ] Set NEXT_PUBLIC_BASE_URL to production domain
- [ ] Test all features
- [ ] Create database backup

---

## 📝 Useful Queries

### View All Products
```sql
SELECT id, name, price, "isActive", "createdAt" 
FROM "Product" 
ORDER BY "createdAt" DESC;
```

### View Recent Orders
```sql
SELECT "orderNumber", "customerName", email, total, status, "createdAt"
FROM "Order"
ORDER BY "createdAt" DESC
LIMIT 10;
```

### Newsletter Subscribers
```sql
SELECT email, "subscribedAt", "isActive"
FROM "Newsletter"
WHERE "isActive" = true
ORDER BY "subscribedAt" DESC;
```

---

## 🎯 Next Steps

1. ✅ **Database Connected** - Done!
2. 📝 **Seed Sample Data** - Run `npm run seed`
3. 🔐 **Change Admin Password** - Use admin:reset script
4. 📧 **Test Email System** - Make a test purchase
5. 🚀 **Deploy to Production** - Update environment variables

---

## 📚 Resources

- **Prisma Documentation**: https://www.prisma.io/docs
- **Supabase Documentation**: https://supabase.com/docs
- **PostgreSQL Documentation**: https://www.postgresql.org/docs/
- **Supabase Dashboard**: https://supabase.com/dashboard

---

## 🆘 Support

If you encounter any issues:
1. Check Supabase dashboard for database status
2. Review error logs in terminal
3. Verify environment variables are set correctly
4. Test connection with `npx prisma db pull`
5. Check Supabase project billing/status

---

**Last Updated**: 2026-04-09
**Status**: ✅ Operational
**Database**: Supabase PostgreSQL
