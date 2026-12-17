import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import Router from "next/router";

import styles from "../styles/TripThree.module.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function TripDetails() {
  const [destinationPlace, setDestinationPlace] = useState({});
  const [userInterest, setUserInterest] = useState({});
  const [userDetails, setUserDetails] = useState({});
  const [itinerary, setItinerary] = useState([]);

useEffect(() => {
    const loadTrip = async () => {

        try {
            // Check logged-in user
            const user = JSON.parse(localStorage.getItem("user"));


            if (!user) {
                Router.push("/login");
                return;
            }

            // Check trip ID
            const tripId = localStorage.getItem("trip_id");


            if (!tripId) {
                console.error("Trip ID not found");
                Router.push("/myTrips");
                return;
            }


            const response = await axios.get(`/api/trips/${tripId}`);


            if (response.data.success) {
                const trip = response.data.trip;

                console.log("Trip data received:", trip);

                setDestinationPlace(trip.tripOne || {});
                setUserInterest(trip.tripTwo || {});
                setUserDetails(trip.tripThree || {});
                setItinerary(trip.itinerary || []);
            }
        } catch (error) {
            console.error("Error loading trip:", error);
            console.error("Error response:", error.response?.data);
            console.error("Error status:", error.response?.status);
        }
    };

    loadTrip();


}, []);

  return (
    <div className={styles.trip_page}>
      {/* HERO SECTION */}
      <section className={styles.main_container}>
        <div className="container">
          <div className="row align-items-center">
            {/* LEFT */}
            <div className="col-lg-6">
              <div className={styles.happy_travelling}>
                <h1>
                  Happy
                  <br />
                  Travelling!
                </h1>

                <p>We’ll get back to you in few hours!</p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="col-lg-6">
              <div className={styles.trip_detail_card}>
                <div className={styles.trip_heading}>
                  <span>📍</span>
                  <h2>Trip Detail</h2>
                </div>

                <div className={styles.detail_line}></div>

                <div className={styles.detail_row}>
                  <strong>👤 Name</strong>
                  <span>:</span>
                  <p>{userDetails.name || "-"}</p>
                </div>

                <div className={styles.detail_row}>
                  <strong>📞 Mobile Number</strong>
                  <span>:</span>
                  <p>(+91) {userDetails.mobile || "-"}</p>
                </div>

                <div className={styles.detail_row}>
                  <strong>📍 Destination</strong>
                  <span>:</span>
                  <p>{destinationPlace.destination || "-"}</p>
                </div>

                <div className={styles.detail_row}>
                  <strong>👥 No of Guests</strong>
                  <span>:</span>
                  <p>{destinationPlace.guests || "-"}</p>
                </div>

                <div className={styles.detail_row}>
                  <strong>❤️ Interest</strong>
                  <span>:</span>
                  <p>{userInterest.user_interest || "-"}</p>
                </div>

                <div className={styles.detail_row}>
                  <strong>₹ Budget per person</strong>
                  <span>:</span>
                  <p>₹ {userInterest.budget || "-"}</p>
                </div>

                <div className={styles.detail_row}>
                  <strong>📅 Start & End Date</strong>
                  <span>:</span>
                  <p>
                    {destinationPlace.startdate || "-"}
                    {", "}
                    {destinationPlace.enddate || "-"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ITINERARY */}
      <section className={styles.itinerary_section}>
        <div className={styles.itinerary_container}>
          <h2 className={styles.itinerary_heading}>
            🗺️ Your Trip Plan is Ready! 🎉
          </h2>

          <p className={styles.itinerary_subheading}>
            Your personalized itinerary has been generated based on your travel
            preferences.
          </p>

          {itinerary.length > 0 ? (
            itinerary.map((dayPlan) => (
              <div key={dayPlan.day} className={styles.day_card}>
                <div className={styles.day_badge}>Day {dayPlan.day}</div>

                <div className={styles.day_content}>
                  <h3>{dayPlan.title}</h3>

                  <ul>
                    {dayPlan.activities.map((activity, index) => (
                      <li key={index}>{activity}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))
          ) : (
            <div className={styles.no_itinerary}>
              Your itinerary is being prepared...
            </div>
          )}

          <div className={styles.back_button_container}>
            <Link href="/myTrips">
              <button className={styles.back_home_button}>
                ← Back To My Trips
              </button>
            </Link>
          </div>
        </div>
      </section>

      <ToastContainer />
    </div>
  );
}

export default TripDetails;
