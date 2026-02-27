import { Op, fn, col } from "sequelize";

import type { Expense, Expenses, ExpenseCreateInput, ExpensesCreateInput } from "@/types/expense-types";
import { ExpenseModel } from "@/db";



export class ExpenseRepository{
        async createSingleExpense(payload: ExpenseCreateInput): Promise<Expense>{
                const expense = await ExpenseModel.create(payload)
                return expense
        }

        async createMultipleExpenses(payload: ExpensesCreateInput): Promise<Expenses>{
                const expenses = await ExpenseModel.bulkCreate(payload)
                return expenses
        }

        async findExpensesByMcc(mcc: string, userId: string, cardId: string){
                const expenses = await ExpenseModel.findAll({where: {userId: userId, cardId: cardId, mcc: mcc}})
                return expenses
        }

        async findExpensesByFixedDate(userId: string, cardId: string, from: string, to: string){
                const expenses = await ExpenseModel.findAll({where: {userId: userId, cardId: cardId, time: {[Op.gte]: from, [Op.lte]: to}}})
                return expenses
        }

        async findAllExpenses(userId:string, cardId: string){
                const expenses = await ExpenseModel.findAll({where: {userId: userId, cardId: cardId}})
                return expenses
        }

        async processExpensesAllTime(userId: string, cardId: string){
                const minimumSpendValue = await ExpenseModel.min("amount", {where: {userId: userId, cardId: cardId}})
                const maximumSpendValue = await ExpenseModel.max("amount", {where: {userId: userId, cardId: cardId}})
                const totalTransactionsAmount = await ExpenseModel.count()
                const totalTransactionValue = await ExpenseModel.sum('amount', {where: {userId: userId, cardId: cardId}})
                const averageSpendValue = totalTransactionValue / totalTransactionsAmount
                const mccFrequency = await ExpenseModel.findAll({where: {userId: userId, cardId: cardId}, attributes:
                        ['mcc', [fn('COUNT', col('mcc')), 'total']],
                        group: ['mcc'], 
                        order: [[fn('COUNT', col('mcc')), 'DESC']]
                });
        }

        async processExpensesForDate(userId: string, cardId: string, from: string, to: string){
                const minimumSpendValue = await ExpenseModel.min("amount", {where: {userId: userId, cardId: cardId, time: {[Op.gte]: from, [Op.lte]: to}}})
                const maximumSpendValue = await ExpenseModel.max("amount", {where: {userId: userId, cardId: cardId, time: {[Op.gte]: from, [Op.lte]: to}}})
                const totalTransactionsAmount = await ExpenseModel.count({where: {userId: userId, cardId: cardId, time: {[Op.gte]: from, [Op.lte]: to}}})
                const totalTransactionValue = await ExpenseModel.sum('amount', { where: {userId: userId, cardId: cardId, time: {[Op.gte]: from, [Op.lte]: to}}})
                const averageSpendValue = totalTransactionsAmount / totalTransactionValue
                const mccFrequency = await ExpenseModel.findAll({where: 
                        { userId: userId, cardId: cardId, time: {[Op.gte]: from, [Op.lte]: to} },
                        
                        attributes:
                        ['mcc', [fn('COUNT', col('mcc')), 'total']],
                                group: ['mcc'], 
                                order: [[fn('COUNT', col('mcc')), 'DESC']]
                });
        }


}

export const expenseRepository = new ExpenseRepository()