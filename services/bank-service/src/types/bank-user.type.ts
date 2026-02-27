// export interface BankUser {
//         id: string;
// 	apiKey: string;
//         bankName: string;
//         createdAt: Date;
//         updatedAt: Date;
// }


// export interface BankUserCreateInput {
// 	id: string;
// 	apiKey: string;
// 	clientId: string;
// 	bankName: string;
// }

// export interface Card {
//         id: string;
// 	userId: string;
//         identifier: string;
//         currencyCode: number;
//         balance: number;
// 	updatedAt: Date;
// }

// export interface CardCreateInput {
// 	userId: string;
// 	identifier: string;
// 	currencyCode: number;
// 	balance: number;
// }


export interface CardCreateInput {
	id: string,
	sendId: string,
	balance: BigInt64Array,
	creditLimit: BigInt64Array,
	type: accountTypes,
	currencyCode: Int32Array,
	cashbackType: cashbackTypes,
	maskedPan: string[],
}

export type CardsCreateInput = CardCreateInput[]


export interface Card {
	userId: string,
	id: string,
	sendId: string,
	balance: BigInt64Array,
	creditLimit: BigInt64Array,
	type: accountTypes,
	currencyCode: Int32Array,
	cashbackType: cashbackTypes,
	maskedPan: string[],
	createdAt: Date,
	updatedAt: Date
}

export type Cards = Card[]


enum accountTypes {
	'black',
	'white',
	'platinum',
	'iron',
	'fop',
	'yellow',
	'eAid'
}

enum cashbackTypes {
	'None',
	'UAH',
	'Miles'
}

export interface userData {
	clientId: string,
	name: string,
	webHookUrl?: string | null,
	permissions: string,
	accounts: {
		id: string,
		sendId: string,
		balance: BigInt64Array,
		creditLimit: BigInt64Array,
		type: accountTypes,
		currencyCode: Int32Array,
		cashbackType: cashbackTypes,
		maskedPan: string[],
	},
	iban: string
}

export interface ExpensesRequest {
	apiKey: string,
	account: string,
	from: string,
	to: string
}

export interface Expense {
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
  counterName: string
}

export type Expenses = Expense[]