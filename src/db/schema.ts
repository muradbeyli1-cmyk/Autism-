import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export type ProfileSettings = {
  voiceRate: number; // 0.5 - 1.2
  tileSize: "normal" | "large";
  calmMode: boolean; // az stimul: yumşaq rənglər, animasiyasız
  soundEffects: boolean;
};

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  age: integer("age").notNull().default(5),
  avatar: text("avatar").notNull().default("🦊"),
  level: integer("level").notNull().default(1), // 1: başlanğıc, 2: orta, 3: inkişaf
  pin: text("pin").notNull().default("1234"),
  tokens: integer("tokens").notNull().default(0),
  tokenGoal: integer("token_goal").notNull().default(5),
  rewardText: text("reward_text").notNull().default("Sevimli mult izləmək"),
  rewardEmoji: text("reward_emoji").notNull().default("📺"),
  settings: jsonb("settings")
    .$type<ProfileSettings>()
    .notNull()
    .default({
      voiceRate: 0.85,
      tileSize: "normal",
      calmMode: false,
      soundEffects: true,
    }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const customCards = pgTable("custom_cards", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id")
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  category: text("category").notNull().default("menim"),
  label: text("label").notNull(),
  emoji: text("emoji").notNull().default("⭐"),
  imageData: text("image_data"),
  audioData: text("audio_data"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const scheduleItems = pgTable("schedule_items", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id")
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  emoji: text("emoji").notNull().default("⭐"),
  time: text("time").notNull().default(""),
  position: integer("position").notNull().default(0),
  doneDate: text("done_date"),
  audioData: text("audio_data"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const activityLogs = pgTable("activity_logs", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id")
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  kind: text("kind").notNull(), // talk | learn | game | schedule | feeling | story | calm | token
  itemKey: text("item_key").notNull().default(""),
  label: text("label").notNull().default(""),
  correct: boolean("correct"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
