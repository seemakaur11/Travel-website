import connectDB from "../db";
import Trip from "../models/Trip";

export default async function handler(req, res) {
    try {
        await connectDB();

        const { id } = req.query;

        // GET - Fetch single trip
        if (req.method === "GET") {
            const trip = await Trip.findById(id);

            if (!trip) {
                return res.status(404).json({
                    success: false,
                    message: "Trip not found",
                });
            }

            return res.status(200).json({
                success: true,
                trip,
            });
        }

        // DELETE - Delete single trip
        if (req.method === "DELETE") {
            const deletedTrip = await Trip.findByIdAndDelete(id);

            if (!deletedTrip) {
                return res.status(404).json({
                    success: false,
                    message: "Trip not found",
                });
            }

            return res.status(200).json({
                success: true,
                message: "Trip deleted successfully",
            });
        }

        return res.status(405).json({
            success: false,
            message: "Method not allowed",
        });
    } catch (error) {
        console.error("Trip API error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
}