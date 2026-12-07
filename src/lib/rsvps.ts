import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";

export type Answer = "yes" | "no";

export type Rsvp = {
  id: string;
  name: string;
  attending: Answer;
  /** ISO timestamp of the latest response */
  at: string;
};

export const NAME_MAX = 60;

type RsvpDoc = {
  _id: ObjectId;
  name: string;
  /** lower-cased name: one response per name, a new one replaces the old */
  nameKey: string;
  attending: Answer;
  at: Date;
};

async function rsvps() {
  const col = (await getDb()).collection<RsvpDoc>("rsvps");
  await col.createIndex({ nameKey: 1 }, { unique: true });
  return col;
}

const toRsvp = (d: RsvpDoc): Rsvp => ({
  id: d._id.toString(),
  name: d.name,
  attending: d.attending,
  at: d.at.toISOString(),
});

export async function saveRsvp(name: string, attending: Answer): Promise<Rsvp> {
  const col = await rsvps();
  const nameKey = name.toLocaleLowerCase();
  const doc = await col.findOneAndUpdate(
    { nameKey },
    {
      $set: { name, attending, at: new Date() },
      $setOnInsert: { nameKey },
    },
    { upsert: true, returnDocument: "after" },
  );
  return toRsvp(doc as RsvpDoc);
}

export async function listRsvps(): Promise<Rsvp[]> {
  const docs = await (await rsvps()).find().sort({ at: -1 }).toArray();
  return docs.map(toRsvp);
}
