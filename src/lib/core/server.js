"use server";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const request = async (path, options) => {
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_BASE_URL is missing");
  }

  const url = `${baseUrl}${path}`;
  const res = await fetch(url, options);
  const text = await res.text();

  console.log(
    "API:",
    options.method || "GET",
    url,
    res.status,
    text || "(empty)",
  );

  if (!res.ok) {
    throw new Error(`API Error ${res.status}: ${text}`);
  }

  return text ? JSON.parse(text) : null;
};

export const serverFetch = async (path) => {
  return request(path, { cache: "no-store" });
};

export const serverMutation = async (path, data, method = "POST") => {
  return request(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};
