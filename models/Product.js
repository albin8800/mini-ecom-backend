import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,         
    },

    price: {
        type: Number,
        required: true,
    },

     category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    quantity: {
        type: Number,
        required: true,
    },

    images: { type: String },

    inStock: {
        type: Number,
        default: 1
    }

    

}, { timestamps: true });

export default mongoose.model('Product', productSchema);