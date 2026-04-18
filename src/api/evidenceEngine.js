const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

export async function analyzeArgument(argument, mode = 'medium') {
  const response = await fetch(`${API_URL}/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': API_KEY,
    },
    body: JSON.stringify({ argument, mode }),
  });

  if (!response.ok) {
    throw { status: response.status, body: await response.json().catch(() => null) };
  }

  return response.json();
}
