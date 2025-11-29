import mongoose, { Document, Schema } from 'mongoose';

export interface ILeave extends Document {
    employee: mongoose.Types.ObjectId;
    type: 'Vacation' | 'Sick' | 'Maternity' | 'Paternity' | 'Unpaid' | 'Other';
    startDate: Date;
    endDate: Date;
    days: number;
    reason: string;
    status: 'Pending' | 'L1_Approved' | 'L2_Approved' | 'Rejected';
    level: 'L1' | 'L2'; // L1 = HR, L2 = Admin (for longer leaves)
    createdBy: mongoose.Types.ObjectId;
    approvedBy?: mongoose.Types.ObjectId;
    rejectionReason?: string;
}

const LeaveSchema: Schema = new Schema({
    employee: { type: Schema.Types.ObjectId, ref: 'Employee', required: true },
    type: {
        type: String,
        enum: ['Vacation', 'Sick', 'Maternity', 'Paternity', 'Unpaid', 'Other'],
        required: true
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    days: { type: Number, required: true },
    reason: { type: String, required: true },
    status: {
        type: String,
        enum: ['Pending', 'L1_Approved', 'L2_Approved', 'Rejected'],
        default: 'Pending'
    },
    level: { type: String, enum: ['L1', 'L2'], default: 'L1' },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    approvedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    rejectionReason: { type: String }
}, { timestamps: true });

export default mongoose.model<ILeave>('Leave', LeaveSchema);
