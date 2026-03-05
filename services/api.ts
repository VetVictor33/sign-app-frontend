const BASE_URL = "http://localhost:3333";

function extractZodErrors(data: any): string {
  if (!data?.errors?.properties) return data?.message || "Erro inesperado";

  const properties = data.errors.properties;

  const messages: string[] = [];

  for (const key in properties) {
    const fieldErrors = properties[key]?.errors;
    if (Array.isArray(fieldErrors)) {
      messages.push(...fieldErrors);
    }
  }

  return messages.join(" | ");
}

async function handleResponse(res: Response) {
  if (!res.ok) {
    const data = await res.json().catch(() => null);

    if (res.status === 400) {
      throw new Error(extractZodErrors(data));
    }

    throw new Error(data?.message || "Erro inesperado");
  }

  return res.json();
}

export async function getDocuments() {
  const res = await fetch(`${BASE_URL}/documents`, {
    cache: "no-store",
  });

  return handleResponse(res);
}

export async function createDocument(data: {
  titulo: string;
  descricao: string;
}) {
  const res = await fetch(`${BASE_URL}/documents`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
}

export async function updateStatus(id: string, status: string) {
  const res = await fetch(`${BASE_URL}/documents/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  return handleResponse(res);
}
