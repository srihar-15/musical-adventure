import mongoose, { Document, Schema } from 'mongoose';

export interface IAuditLog extends Document {
    actor: mongoose.Types.ObjectId;
    actorRole: string;
    action: string;
    entityType: string;
    entityId?: string;
    timestamp: Date;
    metadata?: any;
}

const AuditLogSchema: Schema = new Schema({
    actor: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    actorRole: { type: String, required: true },
    action: { type: String, required: true },
    entityType: { type: String, required: true },
    entityId: { type: String },
    timestamp: { type: Date, default: Date.now },
    metadata: { type: Schema.Types.Mixed }
});

export default mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);
