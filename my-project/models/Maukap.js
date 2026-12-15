import mongoose from "mongoose";

const MaukapSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Название обязательно!"],
    trim: true
  },
  brand: {
    type: String,
    required: [true, "Бренд обязателен!"],
    trim: true
  },
  category: {
    type: String,
    required: [true, "Категория обязательна!"],
    trim: true
  },
  price: {
    type: Number,
    required: [true, "Цена обязательна!"],
    min: 0
  },
  volume: {
    type: Number,
    required: [true, "Объем обязателен!"],
    min: 0
  },
  color: {
    type: String,
    trim: true
  },
  type: {
    type: String,
    trim: true
  },
  image: {
    type: String
  }
});

export default mongoose.model("Maukap", MaukapSchema);

