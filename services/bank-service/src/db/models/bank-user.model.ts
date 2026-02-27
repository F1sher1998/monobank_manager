import type { BankUser} from '@/types/bank-user.type';
import { DataTypes, Model, type Optional } from 'sequelize';
import { sequelize } from '@/db/sequelize';



export type BankUserCreationAttributes = Optional<BankUser, 'id' | 'createdAt' | 'updatedAt'>;

export class BankUserModel extends Model<BankUser, BankUserCreationAttributes> implements BankUser {
        declare id: string;
	declare apiKey: string;
        declare bankName: string;
        declare createdAt: Date;
        declare updatedAt: Date;
}


BankUserModel.init({
	userId: {
		type: DataTypes.UUID,
		allowNull: false,
		defaultValue: DataTypes.UUIDV4
	},

	id: 
});
