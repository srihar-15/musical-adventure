import mongoose, { Document, Schema } from 'mongoose';

export interface IDepartment extends Document {
    name: string;
    budget: number;
    usedBudget: number;
}

const DepartmentSchema: Schema = new Schema({
    name: { type: String, required: true, unique: true },
    budget: { type: Number, default: 0 },
    usedBudget: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model<IDepartment>('Department', DepartmentSchema);
