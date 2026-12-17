import connectDB from "./db";
import Trip from "./models/Trip";

export default async function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed",
        });
    }

    try {
        await connectDB();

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
        });
    }
}

const handleDeleteTrip = async (tripId) => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this trip?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await axios.delete(`/api/trips/${tripId}`);

        if (response.data.success) {
            setTrips((previousTrips) =>
                previousTrips.filter((trip) => trip._id !== tripId)
            );

            // Remove stored trip ID if it is the deleted trip
            const savedTripId = localStorage.getItem("trip_id");

            if (savedTripId === tripId) {
                localStorage.removeItem("trip_id");
            }

            alert("Trip deleted successfully.");
        }
    } catch (error) {
        console.error("Error deleting trip:", error);
        alert("Unable to delete trip. Please try again.");
    }
};