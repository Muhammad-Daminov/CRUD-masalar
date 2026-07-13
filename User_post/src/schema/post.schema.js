import { Schema, model , Types} from 'mongoose';

const  postSchema = new Schema({
    title: { type: String },
    description: { type: String},
    userId: { type: Types.ObjectId, ref: 'User'}
}, {
    timestamps: true,
    versinonKey: false
});

export default model("Post", postSchema)