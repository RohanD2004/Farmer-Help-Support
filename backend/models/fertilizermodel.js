// models/FertilizerPrediction.js
const  mongoose =require( "mongoose");

const FertilizerPredictionSchema = new mongoose.Schema({
    user_id:mongoose.Schema.ObjectId,
    request: {
    Nitrogen: Number,
    Phosphorous: Number,
    Potassium: Number,
    Temperature: Number,
    Humidity: Number,
    Moisture: Number,
    SoilType: String,
    CropType: String,
  },
  response: Object, // store entire AI response JSON
  createdAt: { type: Date, default: Date.now }
});

module.exports= mongoose.model("FertilizerPrediction", FertilizerPredictionSchema);
