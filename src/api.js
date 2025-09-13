const API_BASE = "http://localhost:3000"; // change if your backend runs elsewhere

// single send
export async function sendSingle(to, text) {
  const res = await fetch(`${API_BASE}/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ to, text }),
  });
  return res.json();
}

// bulk send
export async function sendBulk(numbers, text) {
  const res = await fetch(`${API_BASE}/send-bulk`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ numbers, text }),
  });
  return res.json();
}

// bulk media send
export async function sendBulkMedia(numbers, text, file) {
  const formData = new FormData();
  formData.append("numbers", JSON.stringify(numbers));
  formData.append("text", text);
  if (file) formData.append("mediaUrl", file);

  const res = await fetch(`${API_BASE}/send-bulk-media`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}
