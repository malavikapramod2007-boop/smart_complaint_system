const API_URL = "http://localhost:5000/api";

export const getMyComplaints = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/complaints/my`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};

export const createComplaint = async (complaintData) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/complaints`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(complaintData),
  });

  return res.json();
};