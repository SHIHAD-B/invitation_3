import { NAME_MAX, saveRsvp } from "@/lib/rsvps";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, attending } = (body ?? {}) as Record<string, unknown>;
  const cleanName = typeof name === "string" ? name.trim().replace(/\s+/g, " ") : "";

  if (!cleanName || (attending !== "yes" && attending !== "no")) {
    return Response.json(
      { error: "Please enter your name and your answer." },
      { status: 400 },
    );
  }
  if (cleanName.length > NAME_MAX) {
    return Response.json({ error: "That name is a little too long." }, { status: 400 });
  }

  try {
    return Response.json(await saveRsvp(cleanName, attending), { status: 201 });
  } catch {
    return Response.json({ error: "Could not save your response." }, { status: 500 });
  }
}
