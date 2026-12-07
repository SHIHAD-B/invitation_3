import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";

export type Wish = {
  id: string;
  name: string;
  message: string;
  /** ISO timestamp */
  at: string;
};

export const NAME_MAX = 60;
export const MESSAGE_MAX = 500;

type WishDoc = { _id: ObjectId; name: string; message: string; at: Date };

async function wishes() {
  return (await getDb()).collection<WishDoc>("wishes");
}

const toWish = (d: WishDoc): Wish => ({
  id: d._id.toString(),
  name: d.name,
  message: d.message,
  at: d.at.toISOString(),
});

export async function listWishes(): Promise<Wish[]> {
  const docs = await (await wishes()).find().sort({ at: -1 }).limit(500).toArray();
  return docs.map(toWish);
}

export async function addWish(name: string, message: string): Promise<Wish> {
  const doc: WishDoc = { _id: new ObjectId(), name, message, at: new Date() };
  await (await wishes()).insertOne(doc);
  return toWish(doc);
}
