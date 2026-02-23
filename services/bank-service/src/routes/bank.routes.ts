import { Router } from "express";
import { asyncHandler, validateRequest } from "@common/src";
import { createBankUserSchema, cardIdParamsSchema, createCardSchema, bankUserIdParamsSchema,  } from "@/validation/bank-user.schema";
import { createBankUser, getBankUser, getAllBankUsers, createCard, createMultipleCards } from "@/controllers/bank-user.controller";


export const bankUserRoutes: Router = Router();

bankUserRoutes.get('/', asyncHandler(getAllBankUsers));
bankUserRoutes.get('/:id', validateRequest({params:}), asyncHandler(getBankUser));
bankUserRoutes.get('/card/:id', validateRequest({params:}))
bankUserRoutes.post('/', validateRequest({body: createBankUserSchema}), asyncHandler(createBankUser));
bankUserRoutes.post('/card', validateRequest({body: createCardSchema}), asyncHandler(createCard))

