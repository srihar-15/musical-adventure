import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
    email: string;
    passwordHash: string;
    role: 'ADMIN' | 'HR' | 'EMPLOYEE';
    employeeId?: mongoose.Types.ObjectId;
}

const UserSchema: Schema = new Schema({
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['ADMIN', 'HR', 'EMPLOYEE'], required: true },
    employeeId: { type: Schema.Types.ObjectId, ref: 'Employee' }
}, { timestamps: true });

export default mongoose.model<IUser>('User', UserSchema);
