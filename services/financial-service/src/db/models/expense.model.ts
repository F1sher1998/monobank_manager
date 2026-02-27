import { Model, DataTypes, type Optional } from "sequelize";
import { BankUserModel } from '@bank/db/models/bank-user.model'
import { CardModel } from '@bank/db/models/card.model'
import { sequelize } from "@/db/sequelize";
import { Expense } from "@/types/expense-types";


export type ExpenseCreationAttributes = Optional<Expense, 'id' | 'createdAt' | 'updatedAt'>;


export class ExpenseModel extends Model<Expense, ExpenseCreationAttributes> implements Expense {
    declare cardId: string;
    declare userId: string;
    declare uniqueId: string;
    declare id: string;
    declare time: BigInt64Array<ArrayBufferLike>;
    declare description: string;
    declare mcc: Int32Array<ArrayBufferLike>;
    declare originalMcc: Int32Array<ArrayBufferLike>;
    declare hold: boolean;
    declare amount: BigInt64Array<ArrayBufferLike>;
    declare operationAmount: BigInt64Array<ArrayBufferLike>;
    declare currencyCode: Int32Array<ArrayBufferLike>;
    declare commissionRate: BigInt64Array<ArrayBufferLike>;
    declare cashbackAmount: BigInt64Array<ArrayBufferLike>;
    declare balance: BigInt64Array<ArrayBufferLike>;
    declare comment: string;
    declare receiptId: string;
    declare counterEdrpou: string;
    declare counterIban: string;
    declare counterName: string;
    declare createdAt: Date;
    declare updatedAt: Date;
}


ExpenseModel.init(
    {
        id: {
            type: DataTypes.UUID,
            allowNull: false,
            primaryKey: true,
            defaultValue: DataTypes.UUIDV4
        },

        uniqueId: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        userId: {
            type: DataTypes.UUID,
            allowNull: false,
        },

        cardId: {
            type: DataTypes.UUID,
            allowNull: false,
        },

        time: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },

        description: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        mcc: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },

        originalMcc: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },

        hold: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },

        amount: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },

        operationAmount: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },

        currencyCode: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },

        commissionRate: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },

        cashbackAmount: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },

        balance: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },

        comment: {
            type: DataTypes.STRING,
            allowNull: true,
        },

        receiptId: {
            type: DataTypes.STRING,
            allowNull: true,
        },

        counterEdrpou: {
            type: DataTypes.STRING,
            allowNull: true,
        },

        counterIban: {
            type: DataTypes.STRING,
            allowNull: true,
        },

        counterName: {
            type: DataTypes.STRING,
            allowNull: true,
        },

        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },

        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
    },
    {
        sequelize,
        tableName: 'expenses'
    }
);


ExpenseModel.hasOne(BankUserModel, {
    foreignKey: 'userId',
    as: 'bank_users'
});


ExpenseModel.hasOne(CardModel, {
    foreignKey: 'cardId',
    as: 'card'
});


CardModel.hasMany(ExpenseModel, {
    foreignKey: 'cardId',
    as: 'expenses',
    onDelete: 'CASCADE'
});


BankUserModel.hasMany(ExpenseModel, {
    foreignKey: 'userId',
    as: 'expenses',
    onDelete: 'CASCADE'
});
