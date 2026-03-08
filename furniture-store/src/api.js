const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// ==============================
// Helpers
// ==============================
function getToken() {
  return localStorage.getItem("admin_token");
}

function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
  };
}

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "حدث خطأ");
  return data;
}

// ==============================
// Auth
// ==============================
export const authAPI = {
  login: async (email, password) => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse(res);
  },

  verify: async () => {
    const res = await fetch(`${BASE_URL}/api/auth/verify`, {
      headers: authHeaders(),
    });
    return handleResponse(res);
  },

  changePassword: async (currentPassword, newPassword) => {
    const res = await fetch(`${BASE_URL}/api/auth/change-password`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    return handleResponse(res);
  },

  logout: () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_info");
  },
};

// ==============================
// Products
// ==============================
export const productsAPI = {
  getAll: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${BASE_URL}/api/products${query ? "?" + query : ""}`);
    return handleResponse(res);
  },

  getOne: async (id) => {
    const res = await fetch(`${BASE_URL}/api/products/${id}`);
    return handleResponse(res);
  },

  create: async (formData) => {
    const res = await fetch(`${BASE_URL}/api/products`, {
      method: "POST",
      headers: { Authorization: `Bearer ${getToken()}` },
      body: formData, // FormData for file uploads
    });
    return handleResponse(res);
  },

  update: async (id, formData) => {
    const res = await fetch(`${BASE_URL}/api/products/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${getToken()}` },
      body: formData,
    });
    return handleResponse(res);
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/api/products/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    return handleResponse(res);
  },
};

// ==============================
// Categories
// ==============================
export const categoriesAPI = {
  getAll: async () => {
    const res = await fetch(`${BASE_URL}/api/categories`);
    return handleResponse(res);
  },

  create: async (data) => {
    const res = await fetch(`${BASE_URL}/api/categories`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  update: async (id, data) => {
    const res = await fetch(`${BASE_URL}/api/categories/${id}`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/api/categories/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    return handleResponse(res);
  },
};

// ==============================
// Store Info
// ==============================
export const storeAPI = {
  get: async () => {
    const res = await fetch(`${BASE_URL}/api/store`);
    return handleResponse(res);
  },

  update: async (data) => {
    const res = await fetch(`${BASE_URL}/api/store`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
};

// ==============================
// Image URL helper
// ==============================
export function getImageUrl(url) {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${BASE_URL}${url}`;
}
