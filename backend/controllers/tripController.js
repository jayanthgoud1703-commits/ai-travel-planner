const Trip = require("../models/Trip");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const generateTrip = async (req, res) => {
  try {
    const {
      destination,
      days,
      budget,
      interests
    } = req.body;

    const prompt = `
Create a ${days} day travel itinerary for ${destination}.

Budget: ${budget}

Interests: ${interests.join(", ")}

Return ONLY valid JSON.

{
  "itinerary": [
    {
      "day": 1,
      "activities": [
        {
          "title": "",
          "description": "",
          "time": ""
        }
      ]
    }
  ],
  "hotels": [
    {
      "name": "",
      "type": "",
      "price": 100,
      "rating": "4.5"
    }
  ],
  "estimatedBudget": {
    "flights": 400,
    "accommodation": 300,
    "food": 150,
    "activities": 100,
    "total": 950
  },
  "packingList": [
    "Passport",
    "Shoes"
  ]
}
`;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    const clean = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const data = JSON.parse(clean);

    const trip = await Trip.create({
      userId: req.user.id,
      destination,
      days,
      budget,
      interests,
      itinerary: data.itinerary,
      hotels: data.hotels,
      estimatedBudget: data.estimatedBudget,
      packingList: data.packingList
    });

    res.status(201).json(trip);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message
    });
  }
};

const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({
      userId: req.user.id
    }).sort({
      createdAt: -1
    });

    res.json(trips);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

const getTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    res.json(trip);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

const updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    trip.itinerary = req.body.itinerary;

    await trip.save();

    res.json(trip);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    await trip.deleteOne();

    res.json({
      message: "Trip deleted"
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

const regenerateDay = async (req, res) => {
  try {
    const { day, instruction } = req.body;

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const prompt = `
Regenerate Day ${day} for a trip to ${trip.destination}.

Instruction:
${instruction}

Return ONLY valid JSON.

{
  "day": ${day},
  "activities": [
    {
      "title": "",
      "description": "",
      "time": ""
    }
  ]
}
`;

    const result = await model.generateContent(prompt);

    const text = result.response
      .text()
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const newDay = JSON.parse(text);

    trip.itinerary = trip.itinerary.map((item) => {
      if (item.day === day) {
        return newDay;
      }

      return item;
    });

    await trip.save();

    res.json(trip);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

module.exports = {
  generateTrip,
  getTrips,
  getTrip,
  updateTrip,
  deleteTrip,
  regenerateDay
};