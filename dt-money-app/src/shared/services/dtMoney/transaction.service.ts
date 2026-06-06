import { dtMoneyApi } from "@/shared/api/dtmoney";
import { CreateTransactionRequest } from "@/shared/interfaces/http/createTransactionRequest";
import { TransactionCategory } from "@/shared/interfaces/http/transaction-category-response";
import { GetTransactionsParams } from "@/shared/interfaces/http/get-transactions-request";
import qs from "qs";
import { GetTransactionsResponse } from "@/shared/interfaces/http/get-transactions-response";
import { UpdateTransactionRequest } from "@/shared/interfaces/http/createTransactionRequest";

export const getTransactions = async (
  params: GetTransactionsParams,
): Promise<GetTransactionsResponse> => {
  const { data } = await dtMoneyApi.get<GetTransactionsResponse>(
    "/transaction",
    {
      params,
      paramsSerializer: (params) =>
        qs.stringify(params, {
          arrayFormat: "repeat",
        }),
    },
  );

  return data;
};

export const getTransactionCategories = async (): Promise<
  TransactionCategory[]
> => {
  const { data } = await dtMoneyApi.get<TransactionCategory[]>(
    "/transaction/categories",
  );

  return data;
};

export const createTransaction = async (
  transaction: CreateTransactionRequest,
): Promise<void> => {
  await dtMoneyApi.post("/transaction", transaction);
};

export const deleteTransaction = async (
  transactionId: number,
): Promise<void> => {
  await dtMoneyApi.delete(`/transaction/${transactionId}`);
};

export const updateTransaction = async (
  transaction: UpdateTransactionRequest,
): Promise<void> => {
  await dtMoneyApi.put("/transaction", transaction);
};
