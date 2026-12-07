import { addWish, listWishes, MESSAGE_MAX, NAME_MAX } from "@/lib/wishes";

export async function GET() {
  try {
    return Response.json(await listWishes());
  } catch {
    return Response.json({ error: "Could not load wishes." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, message } = (body ?? {}) as Record<string, unknown>;
  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (!cleanName || !cleanMessage) {
    return Response.json(
      { error: "Please enter your name and your wishes." },
      { status: 400 },
    );
  }
  if (cleanName.length > NAME_MAX || cleanMessage.length > MESSAGE_MAX) {
    return Response.json({ error: "That is a little too long." }, { status: 400 });
  }

  try {
    return Response.json(await addWish(cleanName, cleanMessage), { status: 201 });
  } catch {
    return Response.json({ error: "Could not save your wishes." }, { status: 500 });
  }
}
