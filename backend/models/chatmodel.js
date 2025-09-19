const mongoose=require("mongoose");

const messageSchema = new mongoose.Schema({
  role: { type: String, enum: ["farmer", "assistant"], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

const chatSessionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
  messages: [messageSchema], // array of messages
  createdAt: { type: Date, default: Date.now }
});

module.exports=mongoose.model("ChatSession", chatSessionSchema);
