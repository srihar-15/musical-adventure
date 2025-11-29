import mongoose, { Document, Schema } from 'mongoose';

export interface IEmployee extends Document {
    userId: mongoose.Types.ObjectId;
    name: string;
    department: string;
    designation: string;
    salary: number;
    dateOfJoining: Date;
    status: 'Active' | 'Inactive';
    leaveBalance: {
        vacation: number;
        sick: number;
        other: number;
    };
}

const EmployeeSchema: Schema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    department: { type: String, required: true },
    designation: { type: String, required: true },
    salary: { type: Number, required: true },
    dateOfJoining: { type: Date, required: true },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
    leaveBalance: {
        vacation: { type: Number, default: 20 },
        sick: { type: Number, default: 10 },
        other: { type: Number, default: 5 }
    }
}, { timestamps: true });

export default mongoose.model<IEmployee>('Employee', EmployeeSchema);
