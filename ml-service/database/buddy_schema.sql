-- =============================================================================
-- MANASU BUDDY — PostgreSQL / Supabase Schema with Row Level Security (RLS)
-- Strictly separates private journal entries from buddy discovery & messaging.
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Buddy Profiles (Verified college students only)
CREATE TABLE IF NOT EXISTS buddy_profiles (
    profile_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE, -- Links to auth.users(id) in Supabase
    display_name VARCHAR(80) NOT NULL,
    department VARCHAR(100),
    year_of_study VARCHAR(40),
    avatar_url TEXT,
    short_intro TEXT NOT NULL,
    college_verified BOOLEAN NOT NULL DEFAULT FALSE,
    is_discoverable BOOLEAN NOT NULL DEFAULT FALSE,
    preferred_spot_id UUID NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Buddy Interests
CREATE TABLE IF NOT EXISTS buddy_interests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    interest_name VARCHAR(60) NOT NULL,
    UNIQUE(profile_id, interest_name)
);

-- 3. Buddy Preferences (Activities, Interaction Style, Availability)
CREATE TABLE IF NOT EXISTS buddy_preferences (
    profile_id UUID PRIMARY KEY REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    buddy_types TEXT[] NOT NULL DEFAULT '{}',
    interaction_styles TEXT[] NOT NULL DEFAULT '{}',
    availability TEXT[] NOT NULL DEFAULT '{}',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Public Campus Meeting Spots (Approximate predefined locations, never live GPS)
CREATE TABLE IF NOT EXISTS campus_meeting_spots (
    spot_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(120) NOT NULL,
    category VARCHAR(60) NOT NULL, -- 'Library', 'Cafeteria', 'Academic', 'Activity Area', 'Public Spot'
    description TEXT NOT NULL,
    approx_lat DOUBLE PRECISION NOT NULL,
    approx_lng DOUBLE PRECISION NOT NULL,
    is_public BOOLEAN NOT NULL DEFAULT TRUE
);

-- 5. Buddy Requests (Mutual-consent connection flow)
CREATE TABLE IF NOT EXISTS buddy_requests (
    request_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID NOT NULL REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'cancelled')),
    intro_note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (sender_id <> receiver_id)
);

-- 6. Accepted Buddy Connections
CREATE TABLE IF NOT EXISTS buddy_connections (
    connection_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_a UUID NOT NULL REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    profile_b UUID NOT NULL REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    connected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (profile_a < profile_b),
    UNIQUE(profile_a, profile_b)
);

-- 7. Private Conversations (One-to-one for accepted connections only)
CREATE TABLE IF NOT EXISTS buddy_conversations (
    conversation_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    connection_id UUID NOT NULL UNIQUE REFERENCES buddy_connections(connection_id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Private Messages
CREATE TABLE IF NOT EXISTS buddy_messages (
    message_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES buddy_conversations(conversation_id) ON DELETE CASCADE,
    sender_profile_id UUID NOT NULL REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    body TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Safety: Blocks
CREATE TABLE IF NOT EXISTS buddy_blocks (
    block_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    blocker_id UUID NOT NULL REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    blocked_id UUID NOT NULL REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(blocker_id, blocked_id)
);

-- 10. Safety: Reports & Moderation Queue
CREATE TABLE IF NOT EXISTS buddy_reports (
    report_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id UUID NOT NULL REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    reported_id UUID NOT NULL REFERENCES buddy_profiles(profile_id) ON DELETE CASCADE,
    category VARCHAR(80) NOT NULL,
    details TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'pending_review',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_buddy_profiles_discoverable ON buddy_profiles(college_verified, is_discoverable);
CREATE INDEX IF NOT EXISTS idx_buddy_requests_receiver ON buddy_requests(receiver_id, status);
CREATE INDEX IF NOT EXISTS idx_buddy_messages_conv ON buddy_messages(conversation_id, sent_at);

-- =============================================================================
-- Row Level Security (RLS) Policies (Supabase / PostgreSQL)
-- =============================================================================
ALTER TABLE buddy_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE buddy_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE buddy_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE buddy_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE buddy_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE buddy_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE buddy_reports ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can edit their own; verified users can view discoverable non-blocked profiles
CREATE POLICY "Users manage own buddy profile" ON buddy_profiles
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Verified users view discoverable profiles" ON buddy_profiles
    FOR SELECT USING (
        college_verified = TRUE
        AND is_discoverable = TRUE
        AND NOT EXISTS (
            SELECT 1 FROM buddy_blocks b
            WHERE (b.blocker_id = buddy_profiles.profile_id OR b.blocked_id = buddy_profiles.profile_id)
        )
    );

-- Requests: Only sender or receiver can view
CREATE POLICY "Participants view own requests" ON buddy_requests
    FOR SELECT USING (
        sender_id IN (SELECT profile_id FROM buddy_profiles WHERE user_id = auth.uid())
        OR receiver_id IN (SELECT profile_id FROM buddy_profiles WHERE user_id = auth.uid())
    );

-- Messages: Only conversation participants can read/send
CREATE POLICY "Conversation participants access messages" ON buddy_messages
    FOR ALL USING (
        conversation_id IN (
            SELECT c.conversation_id FROM buddy_conversations c
            JOIN buddy_connections conn ON c.connection_id = conn.connection_id
            JOIN buddy_profiles p ON p.user_id = auth.uid()
            WHERE conn.profile_a = p.profile_id OR conn.profile_b = p.profile_id
        )
    );
