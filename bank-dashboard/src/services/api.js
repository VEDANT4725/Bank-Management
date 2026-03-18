import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080/api/Bank"
});

export const getAccounts = async () => {
  const res = await apiClient.get("/getAll");
  return res.data;
};

export const createAccount = async (account) => {
  const res = await apiClient.post("/AddUser", account);
  return res.data;
};

export const updateAccount = async (accountNumber, account) => {
  const res = await apiClient.put(`/update/${accountNumber}`, account);
  return res.data;
};

export const deleteAccount = async (accountNumber) => {
  const res = await apiClient.delete("/delete", {
    params: { accountNumber }
  });
  return res.data;
};

export const depositToAccount = async (accountNumber, amount) => {
  const res = await apiClient.post("/deposit", {
    accountNumber: accountNumber,
    amount: amount
  });
  return res.data;
};

export const withdrawFromAccount = async (accountNumber, amount) => {
  const res = await apiClient.post("/withdraw", {
    accountNumber: accountNumber,
    amount: amount
  });
  return res.data;
};