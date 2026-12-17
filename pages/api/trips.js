
import connectDB from "./db";
import Trip from "./models/Trip";

export default async function handler(req, res) {
  await connectDB();

  // POST - Save new trip
  if (req.method === "POST") {
    try {
      const { userId, tripOne, tripTwo, tripThree, itinerary } = req.body;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: "User ID is required",
        });
      }

      const trip = await Trip.create({
        userId,
        tripOne,
        tripTwo,
        tripThree,
        itinerary,
      });

      return res.status(201).json({
        success: true,
        message: "Trip saved successfully",
        trip,
      });
    } catch (error) {
      console.error("Error saving trip:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to save trip",
        error: error.message,
      });
    }
  }

  // GET - Get trips of a particular user
  if (req.method === "GET") {
    try {
      const { userId } = req.query;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: "User ID is required",
        });
      }

      const trips = await Trip.find({ userId }).sort({
        createdAt: -1,
      });

      return res.status(200).json({
        success: true,
        trips,
      });
    } catch (error) {
      console.error("Error fetching trips:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch trips",
        error: error.message,
      });
    }
  }

  return res.status(405).json({
    success: false,
    message: "Method not allowed",
  });
}

