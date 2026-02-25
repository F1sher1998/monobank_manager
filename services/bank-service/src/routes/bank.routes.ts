import { Router } from "express";
import { asyncHandler, validateRequest } from "@common/src";
import { createCardSchema, createMultipleCardsSchema, createBankUserSchema, cardIdParamsSchema, expensesRequestSchema, userDataRequestSchema } from "@/validation/bank-user.schema";
import { createCard, createMultipleCards, createBankUser, pullUserData, pullUserExpenses } from "@/controllers/bank-user.controller";
import { findCardById, findUserCards, getBankUser, getAllBankUsers } from "@/controllers/bank-user.controller";


export const bankUserRoutes: Router = Router();

bankUserRoutes.get('/users', asyncHandler(getAllBankUsers));
bankUserRoutes.get('/users/:id', validateRequest({params: cardIdParamsSchema}), asyncHandler(getBankUser));
bankUserRoutes.get('/cards/:id', validateRequest({params: cardIdParamsSchema}), asyncHandler(findCardById))
bankUserRoutes.get('/users/cards', validateRequest({params: cardIdParamsSchema}), asyncHandler(findUserCards))
bankUserRoutes.post('/users', validateRequest({body: createBankUserSchema}), asyncHandler(createBankUser));
bankUserRoutes.post('/card', validateRequest({body: createCardSchema}), asyncHandler(createCard))
bankUserRoutes.post('/cards/many', validateRequest({body: createMultipleCardsSchema}), asyncHandler(createMultipleCards))
bankUserRoutes.post('/axios/user-data', validateRequest({body: userDataRequestSchema}), asyncHandler(pullUserData))
bankUserRoutes.post('/axios/user-expenses', validateRequest({body: expensesRequestSchema}), asyncHandler(pullUserExpenses))