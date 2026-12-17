import mongoose from "mongoose";

const TripSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    tripOne: {
      type: mongoose.Mixed,
      default: {},
    },

    tripTwo: {
      type: mongoose.Mixed,
      default: {},
    },

    tripThree: {
      type: mongoose.Mixed,
      default: {},
    },
    itinerary: {
      type: mongoose.Mixed,
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Trip || mongoose.model("Trip", TripSchema);
