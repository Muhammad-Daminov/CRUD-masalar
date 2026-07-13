import {Schema, model, Types} from 'mongoose';


const userSchema = new Schema({
    id: {type: Types.ObjectId},
    username: {type: String, unique: true},
    email: {type: String, unique: true},
}, {
    timestamps: true,
    versionKey: false,
    toJSON: {virtuals: true},
    toObject: {virtuals: true}
});

userSchema.virtual('Posts', {
    ref: 'Post',
    localField: "_id",
    foreignField: 'userId'
})
export default  model('User', userSchema);