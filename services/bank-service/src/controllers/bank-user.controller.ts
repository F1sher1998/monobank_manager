import { createBankUserSchema } from "@/validation/bank-user.schema";
import { bankUserService } from "@/services/bank-user.service";
import { AsyncHandler } from "@common/src";
import { HttpError } from "@common/src";
import { BankUserCreateInput, CardCreateInput, ExpensesRequest } from "@/types/bank-user.type";
import { NetworkResources } from "node:inspector/promises";

export const createBankUser: AsyncHandler = async(req, res, next) => {
        try{
                const payload = req.body as BankUserCreateInput
                const user = await bankUserService.createUser(payload);

                res.status(201).json({ data: user })
        }catch(error){
                next(error)
        }
}

export const getAllBankUsers: AsyncHandler = async(_req, res, next) => {
        try{
                const users = await bankUserService.getAllUsers();
                res.status(200).json({ data: users })
        }catch(error){
                next(error)
        }
}

export const getBankUser: AsyncHandler = async(req, res, next) => {
        try{
                const { id } = req.params as { id: string };
                const user = await bankUserService.getUserById(id);
                
                if(!user){
                        throw new HttpError(404, 'Bank user not found');
                }
                
                res.status(200).json({ data: user })
        }catch(error){
                next(error)
        }
}

export const createCard: AsyncHandler = async(req, res, next) => {
        try{
                const payload = req.body as CardCreateInput;
                const card = await bankUserService.createCard(payload)

                res.status(201).json({data: card})
        }catch(error){
                next(error)
        }
}

export const createMultipleCards: AsyncHandler = async(req, res, next) => {
        try{
                const payload = req.body as CardCreateInput[];
                const cards = await bankUserService.createMultipleCards(payload)
                
                res.status(201).json({data: cards})
        }catch(error){
                next(error)
        }
}

export const findCardById: AsyncHandler = async(req, res, next) => {
        try{
                const { id } = req.params as unknown as { id: string }
                const card = await bankUserService.getCardById(id)

                res.status(200).json({data: card})
        }catch(error){
                next(error)
        }
}

export const findUserCards: AsyncHandler = async(req, res, next) => {
        try{
                const { id } = req.params as unknown as { id: string }
                const cards = await bankUserService.getUserCards(id)

                res.status(200).json({data: cards})
        }catch(error){
                next(error)
        }
}


export const pullUserData: AsyncHandler = async(req, res, next) => {
        try{
                const { apiKey } = req.body as {apiKey: string}
                const data = await bankUserService.pullUserData(apiKey)
                res.status(200).json({data: data})
        }catch(error){
                next(error)
        }
}

export const pullUserExpenses: AsyncHandler = async(req, res, next) => {
        try{
                const payload = req.body as ExpensesRequest
                const data = await bankUserService.pullExpenseData(payload.apiKey, payload.account, payload.from, payload.to)
                res.status(200).json({data: data})
        }catch(error){
                next(error)
        }
}
