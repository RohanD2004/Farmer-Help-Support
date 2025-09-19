const mongoose =require( "mongoose");

const cropPredictionSchema = new mongoose.Schema({
  request: { type: Object, required: true },   // User input (NPK, weather, etc.)
  response: { type: Object, required: true }, 
  user_id:mongoose.Schema.ObjectId, // AI model output
  createdAt: { type: Date, default: Date.now } // Timestamp
});

module.exports=mongoose.model("CropPrediction", cropPredictionSchema);
