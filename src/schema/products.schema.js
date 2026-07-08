import { model, Schema, Types } from "mongoose";

const productsSchema = new Schema({
    id: { type: Types.ObjectId },
    name: { type: String, unique: true },
    price: { type: Number}
});


export default model('Product', productsSchema)
