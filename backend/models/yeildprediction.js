const mongoose =require( "mongoose");

const yieldPredictionSchema = new mongoose.Schema({
  user_id:mongoose.Schema.ObjectId,
  request: { type: Object, required: true },   // User input (Crop, Year, Rainfall, etc.)
  response: { type: Object, required: true },  // Model prediction output
  createdAt: { type: Date, default: Date.now } // Timestamp
});

module.exports= mongoose.model("YieldPrediction", yieldPredictionSchema);
