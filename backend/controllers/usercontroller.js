const User = require("../models/usermodel")
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const ChatSession = require("../models/chatmodel")
const fertilizermodel = require("../models/fertilizermodel")
const croprecommendationmodel = require("../models/croprecommendation");
const yeilpredictionmodel = require("../models/yeildprediction")
const axios = require('axios');
const dotenv= require("dotenv").config();
const url=process.env.FAST_API_URL;
//controller for chat response and store the chat data in the mongodb
const savechat = async (req, res) => {

    const { user_id, farmerMessage,assistantMessage, sessionId } = req.body.data;
    console.log(req.body.data);
    try {
        let session = await ChatSession.findOne({ sessionId });

        if (!session) {
            // create new session if not exists
            session = new ChatSession({ sessionId, user_id, messages: [] });
        }

        // Push farmer + assistant messages
        session.messages.push({ role: "farmer", content: farmerMessage });
        session.messages.push({ role: "assistant", content: assistantMessage });

        await session.save();

        res.json({ success: true, session });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to save chat" });
    }


}

//controller for the fertilizer prediction and storing the data in mongodb
const fertilizerPrediction = async (req, res) => {
    try {
        const userRequest = req.body.data;
        console.log(userRequest);
        // Step 1: Call FastAPI
        const response = await axios.post(`${url}/fertilizer/predict`, {
            "Nitrogen": Number(userRequest.nitrogen),
            "Phosphorous": Number(userRequest.phosphorus),
            "Potassium": Number(userRequest.potassium),
            "Temperature": Number(userRequest.temperature),
            "Humidity": Number(userRequest.humidity),
            "Moisture": Number(userRequest.moisture),
            "Soil Type": userRequest.soilType,
            "Crop Type": userRequest.cropType
        });

        // Step 2: Save request + response in MongoDB
        const saved = new fertilizermodel({
            user_id: userRequest.user_id,
            request: {
                Nitrogen: userRequest.nitrogen,
                Phosphorous: userRequest.phosphorus,
                Potassium: userRequest.potassium,
                Temperature: userRequest.temperature,
                Humidity: userRequest.humidity,
                Moisture: userRequest.moisture,
                SoilType: userRequest.soilType,
                CropType: userRequest.cropType,
            },
            response: aiResponse.data
        });

        await saved.save();

        // Step 3: Send response back to frontend
        res.json(response.data);

    } catch (error) {
        console.error("Error:", error.message);
        res.status(500).json({ error: "Something went wrong" });
    }
}


//controller for crop recommendation and storing the data in  mongodb 
const croprecommed = async (req, res) => {
    try {
        const userInput = req.body.data;
        console.log(userInput);

        // Forward request to FastAPI
        const response = await axios.post(`${url}/crop/predict`, {

            "inputs": [
                {
                    "N": Number(userInput.nitrogen),
                    "P": Number(userInput.phosphorus),
                    "K": Number(userInput.potassium),
                    "temperature": Number(userInput.temperature),
                    "humidity": Number(userInput.humidity),
                    "ph": Number(userInput.ph),
                    "rainfall": Number(userInput.rainfall)
                }
            ],
            "return_proba": false


        });

        const predictionData = {
            user_id: userInput.user_id,
            request: userInput,
            response: response.data,
            createdAt: new Date()
        };

        // Save to MongoDB
        const savedPrediction = new croprecommendationmodel(predictionData);
        await savedPrediction.save();
        res.json({
            success: true,
            data: response.data,
            savedId: savedPrediction._id
        });
    } catch (error) {
        console.error("Error in crop prediction:", error.message);
        res.status(500).json({ success: false, error: error.message });
    }
}

const yeildprediction = async (req, res) => {
    try {
        const userInput = req.body.data;
        console.log(userInput);
        // Forward request to FastAPI model
        const response = await axios.post(`${url}/yieldprediction/predict`, {
            "Crop": userInput.crop,
            "Crop_Year": Number(userInput.cropYear),
            "Season": "Whole Year",
            "State": "Assam",
            "Area": Number(userInput.area),
            "Production": Number(userInput.production),
            "Annual_Rainfall": Number(userInput.annualRainfall),
            "Fertilizer": Number(userInput.fertilizer),
            "Pesticide": Number(userInput.area) * 1

        });

        const predictionData = {
            user_id: mongoose.Schema.ObjectId(userInput.user_id),
            request: userInput,
            response: response.data,
            createdAt: new Date()
        };

        // // Save to MongoDB
        const savedPrediction = new yeilpredictionmodel(predictionData);
        await savedPrediction.save();
        res.json({
            success: true,
            data: response.data,
            savedId: savedPrediction._id
        });
    } catch (error) {
        console.error("Error in yield prediction:", error.message);
        res.status(500).json({ success: false, error: error.message });
    }
}


module.exports = {
    savechat,
    fertilizerPrediction,
    croprecommed,
    yeildprediction,
}