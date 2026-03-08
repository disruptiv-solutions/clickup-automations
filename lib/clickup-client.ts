const CLICKUP_API_BASE = "https://api.clickup.com/api/v2";

export interface CreateTaskParams {
  name: string;
  description?: string;
  status?: string;
}

export const createTask = async (
  listId: string,
  params: CreateTaskParams
): Promise<{ id: string }> => {
  const token = process.env.CLICKUP_API_TOKEN;
  if (!token) {
    throw new Error("CLICKUP_API_TOKEN environment variable is not set");
  }

  const res = await fetch(`${CLICKUP_API_BASE}/list/${listId}/task`, {
    method: "POST",
    headers: {
      Authorization: token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: params.name,
      description: params.description,
      ...(params.status && { status: params.status }),
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ClickUp API error ${res.status}: ${errText}`);
  }

  const data = (await res.json()) as { id: string };
  return data;
};
