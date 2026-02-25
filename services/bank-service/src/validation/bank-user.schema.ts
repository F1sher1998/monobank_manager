import { z } from "@common/src";
import { string } from "zod";

export const createBankUserSchema = z.object({
        displayName: z.string(),
        apiKey: z.string(),
        clientId: z.string().optional()
})

export const bankUserIdParamsSchema = z.object({
        id: z.string().uuid()
})

export const createCardSchema = z.object({
        identifier: z.string(),
        currencyCode: z.number(),
        balance: z.number()
})

export const createMultipleCardsSchema = z.object({
        cards: z.array(createCardSchema)
})

export const cardIdParamsSchema = z.object({
        id: z.string().uuid()
})

export const userDataRequestSchema = z.object({
        apiKey: z.string()
})

export const expensesRequestSchema = z.object({
        apiKey: userDataRequestSchema,
        account: z.string(),
        from: z.string(),
        to: z.string()
})