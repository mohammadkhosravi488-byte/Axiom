CREATE TABLE learning_state (user_id TEXT PRIMARY KEY NOT NULL, data TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 1, updated_at TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE memberships (user_id TEXT PRIMARY KEY NOT NULL, plan TEXT NOT NULL DEFAULT 'free', active INTEGER NOT NULL DEFAULT 0, subscription_id TEXT);
--> statement-breakpoint
CREATE TABLE files (id TEXT PRIMARY KEY NOT NULL, user_id TEXT NOT NULL, name TEXT NOT NULL, mime TEXT NOT NULL, size INTEGER NOT NULL, subject TEXT NOT NULL, object_key TEXT NOT NULL, created_at TEXT NOT NULL);
--> statement-breakpoint
CREATE INDEX files_owner ON files(user_id);
--> statement-breakpoint
CREATE TABLE specialists (id TEXT PRIMARY KEY NOT NULL, owner_id TEXT NOT NULL, name TEXT NOT NULL, subjects TEXT NOT NULL, bio TEXT NOT NULL, created_at TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE support_requests (id TEXT PRIMARY KEY NOT NULL, user_id TEXT NOT NULL, specialist_id TEXT NOT NULL, question_id TEXT NOT NULL, message TEXT NOT NULL, context TEXT NOT NULL, status TEXT NOT NULL, created_at TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE ai_usage (user_id TEXT NOT NULL, day TEXT NOT NULL, requests INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(user_id,day));
--> statement-breakpoint
CREATE TABLE billing_events (id TEXT PRIMARY KEY NOT NULL, created_at TEXT NOT NULL);
