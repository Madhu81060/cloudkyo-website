# Cloudkyo Solutions — Website v3.0

Professional full-stack website for Cloudkyo Solutions Pvt Ltd.

---

## ✅ What Was Built / Changed in This Version

### Changes from v2:
- **Footer** — Removed Services and Technologies columns. Kept ONLY: About Us, Case Studies, Blog, Contact, Privacy Policy
- **Dark Mode** — Removed completely (moon icon gone from navbar)
- **Fake numbers** — Removed all fake counts like "50+ Projects", "13 followers" etc. Only real stats shown
- **Supabase** — Used ONLY for contact form storage. All other sections use static data
- **Contact Form** — Now sends REAL EMAIL via nodemailer (SMTP). User gets confirmation email, team gets enquiry email
- **Privacy Policy** — Full dedicated page at `/privacy-policy` linked from footer
- **Responsive** — All sections fully responsive: mobile (320px+), tablet (768px+), desktop (1280px+)
- **No fake visitor counters** — Real-time visitor badge removed
- **Blog likes** — Local state only, no Supabase dependency

---

## 🚀 Setup (3 Steps)

### 1. Install
```bash
cd cloudkyo
npm install
```

### 2. Configure Environment
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
# Supabase (for saving contact form submissions)
NEXT_PUBLIC_SUPABASE_URL=https://skleocvotqtsajndaxnh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Email (for sending real emails when contact form is submitted)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@gmail.com
EMAIL_PASS=your-gmail-app-password    # NOT your normal password — create App Password
EMAIL_TO=info@cloudkyo.com           # Where enquiries are sent
```

### 3. Run
```bash
npm run dev
# Open http://localhost:3000
```

---

## 📧 Email Setup (Gmail)

1. Go to Google Account → Security → 2-Step Verification (enable it)
2. Go to Google Account → Security → App Passwords
3. Generate password for "Mail" app
4. Use that 16-character password as `EMAIL_PASS`

**What happens when someone submits the contact form:**
- Form data is saved to Supabase `contact_submissions` table
- Team receives a formatted HTML email at `EMAIL_TO`
- User receives a confirmation email at their address

---

## 🗄️ Supabase Setup

Run `supabase-schema.sql` in your Supabase SQL Editor. Only one table is used:

```sql
CREATE TABLE contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  service TEXT,
  budget TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anon_insert" ON contact_submissions FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "auth_read"   ON contact_submissions FOR SELECT TO authenticated USING (true);
```

---

## 📁 Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   ├── globals.css             # All styles + responsive
│   ├── privacy-policy/page.tsx # Full privacy policy page
│   ├── blog/page.tsx           # Blog listing page
│   └── api/contact/route.ts   # Contact API — saves to Supabase + sends email
├── components/
│   ├── Navbar.tsx              # Sticky nav, no dark mode, mobile responsive
│   ├── Footer.tsx              # Company links only (About/Blog/Contact/Privacy)
│   ├── ChatWidget.tsx          # Chat (no Supabase, local state only)
│   └── sections/
│       ├── Hero.tsx            # Typewriter animation, parallax, no fake numbers
│       ├── Services.tsx        # 6 service cards
│       ├── Technologies.tsx    # Tech stack + expertise bars
│       ├── Projects.tsx        # 3 case studies (static)
│       ├── About.tsx           # Company info
│       ├── Testimonials.tsx    # Carousel (static data)
│       ├── Pricing.tsx         # 3 tiers, INR/USD toggle
│       ├── Blog.tsx            # 4 posts (static, like button in local state)
│       └── Contact.tsx         # Form → API → Supabase + Email
└── lib/
    └── supabase.ts             # Only saveContact() function
```

---

## 🎨 Design

| Token      | Value     |
|------------|-----------|
| Navy       | #0a2463   |
| Blue       | #1565c0   |
| Sky        | #29b6f6   |
| Light      | #e3f2fd   |
| Dark (BG)  | #050e24   |

Fonts: Playfair Display (headings) + DM Sans (body)

---

## 🌐 Deploy to Vercel

```bash
npx vercel
```

Add env vars in Vercel Dashboard → Project → Settings → Environment Variables.

---

**Cloudkyo Solutions Pvt Ltd**
Email: info@cloudkyo.com | Website: www.cloudkyo.com | Hyderabad, India
