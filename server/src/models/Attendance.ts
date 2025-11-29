import mongoose, { Document, Schema } from 'mongoose';

export interface IAttendance extends Document {
    employee: mongoose.Types.ObjectId;
    date: Date;
    checkIn?: Date;
    checkOut?: Date;
    totalHours?: number;
    status: 'On-time' | 'Late' | 'Missing' | 'Absent';
}

const AttendanceSchema: Schema = new Schema({
    employee: { type: Schema.Types.ObjectId, ref: 'Employee', required: true },
    date: { type: Date, required: true },
    checkIn: { type: Date },
    checkOut: { type: Date },
    totalHours: { type: Number, default: 0 },
    status: {
        type: String,
        enum: ['On-time', 'Late', 'Missing', 'Absent'],
        default: 'Missing'
    }
}, { timestamps: true });

// Compound index to ensure one record per employee per day
AttendanceSchema.index({ employee: 1, date: 1 }, { unique: true });

export default mongoose.model<IAttendance>('Attendance', AttendanceSchema);
