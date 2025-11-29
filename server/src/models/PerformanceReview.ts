import mongoose, { Document, Schema } from 'mongoose';

export interface IPerformanceReview extends Document {
    employee: mongoose.Types.ObjectId;
    reviewer: mongoose.Types.ObjectId;
    rating: number; // 1-5
    comments: string;
    period: string; // e.g., "Q1 2025"
}

const PerformanceReviewSchema: Schema = new Schema({
    employee: { type: Schema.Types.ObjectId, ref: 'Employee', required: true },
    reviewer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comments: { type: String, required: true },
    period: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model<IPerformanceReview>('PerformanceReview', PerformanceReviewSchema);
