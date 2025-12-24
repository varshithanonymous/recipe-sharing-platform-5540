# Database Schema

## Setup Instructions

### Option 1: Supabase (Recommended)

1. Create a free account at [Supabase](https://supabase.com)
2. Create a new project
3. Go to SQL Editor and run the following SQL:

```sql
-- Create users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index on email for faster lookups
CREATE INDEX idx_users_email ON users(email);
```

4. Get your credentials from Project Settings > API:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your anon/public key
   - `SUPABASE_SERVICE_ROLE_KEY`: Your service role key (keep secret!)

5. Update `.env.local` with your credentials

### Option 2: Vercel Postgres

If deploying to Vercel, you can use Vercel Postgres which auto-provisions:

1. Deploy to Vercel
2. Go to your project > Storage > Create Database
3. Select Postgres
4. Environment variables will be automatically set

## Database Schema

### Users Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key, auto-generated |
| email | VARCHAR(255) | User email, unique |
| password | VARCHAR(255) | Hashed password |
| name | VARCHAR(255) | User's full name |
| created_at | TIMESTAMP | Account creation time |
| updated_at | TIMESTAMP | Last update time |
