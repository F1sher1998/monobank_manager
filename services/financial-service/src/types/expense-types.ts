export interface ExpenseCreateInput {
  cardId: string,
  userId: string,
  uniqueId: string,
  time: BigInt64Array,
  description: string,
  mcc: Int32Array,
  originalMcc: Int32Array,
  hold: boolean,
  amount: BigInt64Array,
  operationAmount: BigInt64Array,
  currencyCode: Int32Array,
  commissionRate: BigInt64Array,
  cashbackAmount: BigInt64Array,
  balance: BigInt64Array,
  comment: string,
  receiptId: string,
  counterEdrpou: string,
  counterIban: string,
  counterName: string
}

export type ExpensesCreateInput = ExpenseCreateInput[]

export interface Expense {
  cardId: string,
  userId: string,
  uniqueId: string,
  id: string,
  time: BigInt64Array,
  description: string,
  mcc: Int32Array,
  originalMcc: Int32Array,
  hold: boolean,
  amount: BigInt64Array,
  operationAmount: BigInt64Array,
  currencyCode: Int32Array,
  commissionRate: BigInt64Array,
  cashbackAmount: BigInt64Array,
  balance: BigInt64Array,
  comment: string,
  receiptId: string,
  counterEdrpou: string,
  counterIban: string,
  counterName: string,
  createdAt: Date,
  updatedAt: Date
}

export type Expenses = Expense[]