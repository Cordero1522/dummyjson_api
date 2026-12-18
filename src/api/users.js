const BASE_URL = "https://dummyjson.com/users";

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `Error ${response.status}`);
  }
  return response.json();
}

const withBody = (method, data) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});

export const getUsers = ({ limit = 10, skip = 0, q = "" } = {}) => {
  const params = new URLSearchParams({ limit, skip });
  if (q) params.set("q", q);
  const path = q ? `${BASE_URL}/search` : BASE_URL;
  return request(`${path}?${params}`);
};
export const searchUsers = (q) =>
  request(`${BASE_URL}/search?q=${encodeURIComponent(q)}`);
export const createUser = (data) => request(`${BASE_URL}/add`, withBody("POST", data));
export const updateUser = (id, data) => request(`${BASE_URL}/${id}`, withBody("PATCH", data));
export const deleteUser = (id) => request(`${BASE_URL}/${id}`, { method: "DELETE" });
export const getLastUserId = async () => {
  const data = await request(
    `${BASE_URL}?limit=1&sortBy=id&order=desc&select=id`
  );
  return data.users[0]?.id ?? 0;
};