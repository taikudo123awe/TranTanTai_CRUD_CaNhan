export const API_BASE = '/api';

const buildHeaders = (token, isJson = true) => {
  const headers = {};
  if (isJson) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
};

const parseResponse = async (res) => {
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (_err) {
    data = text;
  }

  if (!res.ok) {
    const message = data?.message || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
};

export const apiGet = async (url, token) => {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: buildHeaders(token, false)
  });
  return parseResponse(res);
};

export const apiPost = async (url, body, token) => {
  const res = await fetch(`${API_BASE}${url}`, {
    method: 'POST',
    headers: buildHeaders(token, true),
    body: JSON.stringify(body)
  });
  return parseResponse(res);
};

export const apiPut = async (url, body, token) => {
  const res = await fetch(`${API_BASE}${url}`, {
    method: 'PUT',
    headers: buildHeaders(token, true),
    body: JSON.stringify(body)
  });
  return parseResponse(res);
};

export const apiPatch = async (url, body, token) => {
  const res = await fetch(`${API_BASE}${url}`, {
    method: 'PATCH',
    headers: buildHeaders(token, true),
    body: JSON.stringify(body)
  });
  return parseResponse(res);
};

export const apiDelete = async (url, token) => {
  const res = await fetch(`${API_BASE}${url}`, {
    method: 'DELETE',
    headers: buildHeaders(token, false)
  });
  return parseResponse(res);
};
