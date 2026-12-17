import React, { useEffect, useState } from "react";
import axios from "axios";
import Router from "next/router";

import Navbar from "../components/navbar";
import styles from "../styles/MyTrips.module.css";

function MyTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
          Router.push("/login");
          return;
        }

        const response = await axios.get(`/api/my-trips?userId=${user.id}`);

        if (response.data.success) {
          setTrips(response.data.trips);
        }
      } catch (error) {
        console.error("Error fetching trips:", error);
        setError("Unable to load saved trips.");
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, []);

  const handleViewTrip = (tripId) => {
    localStorage.setItem("trip_id", tripId);
    Router.push("/tripDetails");
  };

  const handleDeleteTrip = async (tripId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this trip?",
    );

    if (!confirmDelete) return;

    try {
      const response = await axios.delete(`/api/trips/${tripId}`);

      if (response.data.success) {
        setTrips((previousTrips) =>
          previousTrips.filter((trip) => trip._id !== tripId),
        );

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

  if (loading) {
    return (
      <>
        <Navbar />
        <div className={styles.page}>
          <div className={styles.loading}>
            <h2>My Trips</h2>
            <p>Loading your trips...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className={styles.page}>
          <div className={styles.errorBox}>{error}</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className={styles.page}>
        <div className={styles.header}>
          <p className={styles.smallTitle}>SMART TRAVELLER</p>

          <h1>My Trips</h1>

          <p className={styles.subtitle}>
            Your saved trips and personalized travel plans
          </p>
        </div>

        {trips.length === 0 ? (
          <div className={styles.emptyBox}>
            <div className={styles.emptyIcon}>🧳</div>

            <h3>No saved trips yet</h3>

            <p>
              You haven't planned any trips yet. Start planning your next
              adventure with Smart Traveller.
            </p>

            <button
              className={styles.viewButton}
              onClick={() => Router.push("/tripOne")}
            >
              Plan Your First Trip →
            </button>
          </div>
        ) : (
          <div className={styles.tripGrid}>
            {trips.map((trip) => (
              <div className={styles.tripCard} key={trip._id}>
                <div className={styles.cardTop}>
                  <div>
                    <p className={styles.destinationLabel}>YOUR DESTINATION</p>

                    <h2>
                      📍{" "}
                      {trip.tripOne?.destination || "Destination not available"}
                    </h2>
                  </div>

                  <div className={styles.tripIcon}>✈️</div>
                </div>

                <div className={styles.divider}></div>

                <div className={styles.detailsGrid}>
                  <div className={styles.detailItem}>
                    <span>📅</span>
                    <div>
                      <small>Dates</small>
                      <p>
                        {trip.tripOne?.startdate || "-"}
                        {" → "}
                        {trip.tripOne?.enddate || "-"}
                      </p>
                    </div>
                  </div>

                  <div className={styles.detailItem}>
                    <span>👥</span>
                    <div>
                      <small>Guests</small>
                      <p>{trip.tripOne?.guests || "-"}</p>
                    </div>
                  </div>

                  <div className={styles.detailItem}>
                    <span>❤️</span>
                    <div>
                      <small>Interest</small>
                      <p>{trip.tripTwo?.user_interest || "-"}</p>
                    </div>
                  </div>

                  <div className={styles.detailItem}>
                    <span>💰</span>
                    <div>
                      <small>Budget</small>
                      <p>₹{trip.tripTwo?.budget || "-"}</p>
                    </div>
                  </div>
                </div>

                <div className={styles.traveller}>
                  <span>👤</span>
                  <div>
                    <small>Traveller</small>
                    <p>{trip.tripThree?.name || "-"}</p>
                  </div>
                </div>

                <button
                  className={styles.viewButton}
                  onClick={() => handleViewTrip(trip._id)}
                >
                  View Trip Plan
                  <span>→</span>
                </button>

                <button
                  className={styles.deleteButton}
                  onClick={() => handleDeleteTrip(trip._id)}
                >
                  🗑️ Delete Trip
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default MyTrips;
