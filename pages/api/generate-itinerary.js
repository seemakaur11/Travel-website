export default function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed",
        });
    }

    try {
        const { tripOne, tripTwo } = req.body;

        if (!tripOne || !tripTwo) {
            return res.status(400).json({
                success: false,
                message: "Trip details are required",
            });
        }

        const startDate = new Date(tripOne.startdate);
        const endDate = new Date(tripOne.enddate);

        const duration =
            Math.ceil(
                (endDate - startDate) / (1000 * 60 * 60 * 24)
            ) + 1;

        const itinerary = [];

        for (let i = 0; i < duration; i++) {
            const dayNumber = i + 1;

            itinerary.push({
                day: dayNumber,
                title:
                    dayNumber === 1
                        ? "Arrival & Local Exploration"
                        : dayNumber === duration
                        ? "Final Exploration & Departure"
                        : "Sightseeing & Activities",

                activities: [
                    dayNumber === 1
                        ? `Arrive in ${tripOne.destination} and check-in`
                        : `Explore popular places in ${tripOne.destination}`,

                    `Enjoy ${tripTwo.user_interest} activities`,

                    `Evening leisure and local exploration`,
                ],
            });
        }

        return res.status(200).json({
            success: true,
            destination: tripOne.destination,
            duration,
            itinerary,
        });
    } catch (error) {
        console.error("Itinerary generation error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to generate itinerary",
        });
    }
}