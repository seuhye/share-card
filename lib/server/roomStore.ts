import { neon } from "@neondatabase/serverless";
import { Room } from "@/types/room";
import { createRoom } from "@/lib/room";
import { Locale } from "@/types/question";

type RoomRow = {
  id: string;
  name: string;
  used_question_ids: string[];
  created_at: string;
  default_locale: Locale;
};

function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

function getSql() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured");
  }
  return neon(databaseUrl);
}

// In-memory fallback for local dev when Postgres is not configured.
const devStore = new Map<string, Room>();

let schemaReady: Promise<void> | null = null;

async function ensureSchema(): Promise<void> {
  if (!isDatabaseConfigured()) return;
  if (!schemaReady) {
    const sql = getSql();
    schemaReady = sql`
      CREATE TABLE IF NOT EXISTS rooms (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        used_question_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
        created_at TIMESTAMPTZ NOT NULL,
        default_locale TEXT NOT NULL CHECK (default_locale IN ('ko', 'ja'))
      )
    `.then(() => undefined);
  }
  await schemaReady;
}

function rowToRoom(row: RoomRow): Room {
  return {
    id: row.id,
    name: row.name,
    usedQuestionIds: row.used_question_ids,
    createdAt: new Date(row.created_at).toISOString(),
    defaultLocale: row.default_locale,
  };
}

export async function getRoomFromStore(roomId: string): Promise<Room | null> {
  if (!isDatabaseConfigured()) {
    return devStore.get(roomId) ?? null;
  }

  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, name, used_question_ids, created_at, default_locale
    FROM rooms
    WHERE id = ${roomId}
    LIMIT 1
  `) as RoomRow[];
  const row = rows[0];
  return row ? rowToRoom(row) : null;
}

export async function saveRoomToStore(room: Room): Promise<void> {
  if (!isDatabaseConfigured()) {
    devStore.set(room.id, room);
    return;
  }

  await ensureSchema();
  const sql = getSql();
  await sql`
    INSERT INTO rooms (id, name, used_question_ids, created_at, default_locale)
    VALUES (
      ${room.id},
      ${room.name},
      ${JSON.stringify(room.usedQuestionIds)}::jsonb,
      ${room.createdAt},
      ${room.defaultLocale}
    )
    ON CONFLICT (id) DO UPDATE SET
      name = EXCLUDED.name,
      used_question_ids = EXCLUDED.used_question_ids
  `;
}

export async function createRoomInStore(params: {
  name: string;
  locale?: Locale;
}): Promise<Room> {
  const room = createRoom(params);
  await saveRoomToStore(room);
  return room;
}
