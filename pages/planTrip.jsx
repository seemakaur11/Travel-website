
import React from "react";
import Link from "next/link";
import styles from "../styles/Plantrip.module.css";

function PlanTrip() {
  return (
    <>
      <div className={styles.home_PlanTrip}>
        <div className={styles.home_bestTrip}>
          <h1>
            YOUR BEST TRIP,
            <br />
            UNIQUE TO YOUR NEEDS, JUST A FEW CLICKS AWAY
          </h1>

          <p>
            Discover amazing destinations and create your perfect travel
            experience with Smart Traveller.
          </p>
        </div>
      </div>

      <div className={styles.home_planButton}>
        <Link href="/tripOne" legacyBehavior>
          <a
            className="btn"
            id={styles.home_planYourTrip}
            type="button"
          >
            <span>Plan Your Trip</span>
          </a>
        </Link>
      </div>
    </>
  );
}

export default PlanTrip;

