-- ============================================================
-- CLOUDKYO SOLUTIONS - COMPLETE SUPABASE SCHEMA v2.0
-- Run this entire file in your Supabase SQL Editor
-- ============================================================

-- 1. CONTACT FORM SUBMISSIONS
CREATE TABLE IF NOT EXISTS contact_submissions (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  company     TEXT,
  service     TEXT,
  budget      TEXT,
  message     TEXT NOT NULL,
  status      TEXT DEFAULT 'new' CHECK (status IN ('new','read','replied','closed')),
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anon_insert_contact" ON contact_submissions FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "auth_read_contact"   ON contact_submissions FOR SELECT TO authenticated USING (true);
CREATE POLICY "auth_update_contact" ON contact_submissions FOR UPDATE TO authenticated USING (true);

-- 2. NEWSLETTER SUBSCRIBERS
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email         TEXT UNIQUE NOT NULL,
  name          TEXT,
  subscribed_at TIMESTAMPTZ DEFAULT NOW(),
  is_active     BOOLEAN DEFAULT true
);
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anon_insert_newsletter" ON newsletter_subscribers FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "auth_read_newsletter"   ON newsletter_subscribers FOR SELECT TO authenticated USING (true);

-- 3. BLOG POSTS
CREATE TABLE IF NOT EXISTS blog_posts (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title        TEXT NOT NULL,
  slug         TEXT UNIQUE NOT NULL,
  excerpt      TEXT,
  content      TEXT,
  cover_image  TEXT,
  author_name  TEXT DEFAULT 'Cloudkyo Team',
  author_avatar TEXT,
  category     TEXT DEFAULT 'Cloud',
  tags         TEXT[] DEFAULT '{}',
  read_time    INT DEFAULT 5,
  is_published BOOLEAN DEFAULT false,
  views        INT DEFAULT 0,
  likes        INT DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_read_published" ON blog_posts FOR SELECT USING (is_published = true);
CREATE POLICY "auth_all_blog"         ON blog_posts FOR ALL TO authenticated USING (true);

-- 4. BLOG COMMENTS
CREATE TABLE IF NOT EXISTS blog_comments (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id    UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  comment    TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE blog_comments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anon_insert_comment" ON blog_comments FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "public_read_approved_comments" ON blog_comments FOR SELECT USING (is_approved = true);
CREATE POLICY "auth_all_comments" ON blog_comments FOR ALL TO authenticated USING (true);

-- 5. TESTIMONIALS
CREATE TABLE IF NOT EXISTS testimonials (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name         TEXT NOT NULL,
  title        TEXT,
  company      TEXT,
  avatar       TEXT,
  content      TEXT NOT NULL,
  rating       INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  service_used TEXT,
  is_featured  BOOLEAN DEFAULT false,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_read_testimonials" ON testimonials FOR SELECT USING (true);
CREATE POLICY "auth_all_testimonials"    ON testimonials FOR ALL TO authenticated USING (true);

-- 6. SITE VISITORS (real-time counter)
CREATE TABLE IF NOT EXISTS site_visitors (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  page       TEXT DEFAULT '/',
  country    TEXT,
  device     TEXT,
  visited_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE site_visitors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anon_insert_visitor" ON site_visitors FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "auth_read_visitors"  ON site_visitors FOR SELECT TO authenticated USING (true);

-- 7. SERVICES INQUIRY TRACKING
CREATE TABLE IF NOT EXISTS service_inquiries (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  service    TEXT NOT NULL,
  count      INT DEFAULT 1,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. LIVE CHAT MESSAGES
CREATE TABLE IF NOT EXISTS chat_messages (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  name       TEXT,
  email      TEXT,
  message    TEXT NOT NULL,
  is_from_user BOOLEAN DEFAULT true,
  is_read    BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anon_insert_chat" ON chat_messages FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_read_own_chat" ON chat_messages FOR SELECT TO anon USING (true);
CREATE POLICY "auth_all_chat" ON chat_messages FOR ALL TO authenticated USING (true);

-- 9. PROJECTS / CASE STUDIES
CREATE TABLE IF NOT EXISTS projects (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title        TEXT NOT NULL,
  description  TEXT,
  tech_stack   TEXT[] DEFAULT '{}',
  industry     TEXT,
  outcome      TEXT,
  cover_image  TEXT,
  is_featured  BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT false,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_read_published_projects" ON projects FOR SELECT USING (is_published = true);
CREATE POLICY "auth_all_projects" ON projects FOR ALL TO authenticated USING (true);

-- REALTIME: Enable realtime on key tables
ALTER PUBLICATION supabase_realtime ADD TABLE site_visitors;
ALTER PUBLICATION supabase_realtime ADD TABLE chat_messages;
ALTER PUBLICATION supabase_realtime ADD TABLE blog_posts;

-- UPDATED_AT TRIGGER
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = NOW(); RETURN NEW; END; $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_contact_updated_at   BEFORE UPDATE ON contact_submissions FOR EACH ROW EXECUTE PROCEDURE update_updated_at();
CREATE TRIGGER trg_blog_updated_at      BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE PROCEDURE update_updated_at();

-- SEED: Sample blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, category, tags, read_time, is_published, author_name, views, likes) VALUES
(
  'How We Saved $2M in Cloud Costs for a Unicorn Startup',
  'cloud-cost-savings-case-study',
  'A deep dive into how Cloudkyo reduced cloud infrastructure spend by $2 million annually through intelligent architecture redesign and right-sizing.',
  'Full article content here... Our team conducted a comprehensive cloud audit...',
  'Case Study',
  ARRAY['AWS','Cost Optimization','Architecture'],
  8, true, 'Vijay Kumar', 1240, 87
),
(
  'Kubernetes vs Docker Swarm: Which to Choose in 2024',
  'kubernetes-vs-docker-swarm-2024',
  'A practical comparison of the two leading container orchestration platforms to help you make the right choice for your team.',
  'Full article content here... Both are powerful options...',
  'DevOps',
  ARRAY['Kubernetes','Docker','DevOps'],
  6, true, 'Cloudkyo Team', 890, 54
),
(
  'Azure DevOps Pipeline: Complete CI/CD Setup Guide',
  'azure-devops-cicd-guide',
  'Step-by-step guide to setting up a professional CI/CD pipeline on Azure DevOps with automated testing, staging, and production deployments.',
  'Full article content here... Azure DevOps is Microsoft s...',
  'DevOps',
  ARRAY['Azure','CI/CD','DevOps','Azure DevOps'],
  10, true, 'Cloudkyo Team', 2100, 143
),
(
  'Terraform Best Practices for Production Infrastructure',
  'terraform-best-practices-production',
  'Learn how to structure your Terraform code for large-scale, multi-environment production deployments with state management and modules.',
  'Full article content here...',
  'Infrastructure',
  ARRAY['Terraform','IaC','AWS','Azure'],
  7, true, 'Cloudkyo Team', 670, 41
);

-- SEED: Sample testimonials
INSERT INTO testimonials (name, title, company, content, rating, service_used, is_featured) VALUES
('Rahul Sharma', 'CTO', 'FinTech Startup, Mumbai', 'Cloudkyo cut our AWS bill by 40% in just 3 months. Their cloud audit was incredibly thorough and the savings were immediate. Highly recommend their cost optimization service.', 5, 'Cloud Migration & Cost Optimization', true),
('Priya Menon', 'VP Engineering', 'E-Commerce Platform', 'We migrated our entire e-commerce platform to GCP with zero downtime. The Cloudkyo team was professional, responsive, and delivered exactly what they promised.', 5, 'Cloud Migration & Integration', true),
('Aditya Reddy', 'Founder & CEO', 'HealthTech SaaS', 'Built our HIPAA-compliant healthcare platform from scratch with Cloudkyo. They understood the compliance requirements perfectly and delivered on time.', 5, 'Custom Software Development', true),
('Sneha Kapoor', 'Head of Data', 'Logistics Corp', 'Their data analytics pipeline transformed how we see our operations. Real-time dashboards, accurate forecasting — exactly what we needed.', 5, 'Data Management & Analytics', true),
('Arjun Singh', 'Director IT', 'Enterprise Group', 'The Azure DevOps setup they did for us reduced our deployment time from days to minutes. The team was knowledgeable and the support post-delivery is excellent.', 5, 'IT Consulting & Support', true),
('Deepa Nair', 'Product Manager', 'EdTech Platform', 'Our mobile app went from concept to App Store in 10 weeks. Clean code, great UI, and the backend on AWS is blazing fast.', 5, 'Web & Mobile App Development', true);

-- SEED: Featured projects
INSERT INTO projects (title, description, tech_stack, industry, outcome, is_featured, is_published) VALUES
('Unicorn Fintech Cloud Migration', 'Complete migration from on-premise to AWS with microservices architecture for a Series-B fintech company.', ARRAY['AWS','Kubernetes','Terraform','PostgreSQL'], 'Finance', '$2M annual cost reduction, 99.9% uptime', true, true),
('Real-time Logistics Dashboard', 'Built a real-time tracking and analytics dashboard processing 1M+ events per day.', ARRAY['GCP','Apache Kafka','React','BigQuery'], 'Logistics', '60% faster decision making, real-time visibility', true, true),
('HIPAA-Compliant Healthcare Platform', 'End-to-end cloud platform for patient management with full HIPAA compliance.', ARRAY['Azure','Node.js','PostgreSQL','.NET'], 'Healthcare', 'Full HIPAA compliance, 50k+ patients served', true, true);
