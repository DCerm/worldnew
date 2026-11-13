ALTER TYPE feed_post_type ADD VALUE IF NOT EXISTS 'poll';
ALTER TYPE feed_post_type ADD VALUE IF NOT EXISTS 'image';

ALTER TABLE feed_posts
  ADD COLUMN IF NOT EXISTS image_url TEXT;

CREATE TABLE IF NOT EXISTS feed_poll_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES feed_posts(id) ON DELETE CASCADE,
  option_text TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (post_id, id)
);

CREATE TABLE IF NOT EXISTS feed_poll_votes (
  post_id UUID NOT NULL REFERENCES feed_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  option_id UUID NOT NULL,
  voted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (post_id, user_id),
  FOREIGN KEY (post_id, option_id) REFERENCES feed_poll_options(post_id, id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_feed_poll_options_post_id ON feed_poll_options(post_id, sort_order);
