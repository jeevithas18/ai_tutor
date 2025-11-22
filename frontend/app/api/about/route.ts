'use server';
export async function Post(request: Request) {
  api_url = process.env.API_URL || "http://localhost:8000";
  const res = await fetch(`${api_url}/about/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: await request.text(),
  });
}