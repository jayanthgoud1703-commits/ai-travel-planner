const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  title: {
    type: String
  },
  description: {
    type: String
  },
  time: {
    type: String
  }
});

const daySchema = new mongoose.Schema({
  day: {
    type: Number
  },
  activities: [activitySchema]
});

const hotelSchema = new mongoose.Schema({
  name: {
    type: String
  },
  type: {
    type: String
  },
  price: {
    type: Number
  },
  rating: {
    type: String
  }
});

const budgetSchema = new mongoose.Schema({
  flights: Number,
  accommodation: Number,
  food: Number,
  activities: Number,
  total: Number
});

const tripSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    destination: {
      type: String,
      required: true
    },

    days: {
      type: Number,
      required: true
    },

    budget: {
      type: String,
      required: true
    },

    interests: [
      {
        type: String
      }
    ],

    itinerary: [daySchema],

    hotels: [hotelSchema],

    estimatedBudget: budgetSchema,

    packingList: [
      {
        type: String
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Trip", tripSchema);