
import React from "react";
import Image from "next/image";

import styles from "../styles/howItWorks.module.css";

import rectangle from "../public/images/home/Rectangle.png";
import rectangle1 from "../public/images/home/Rectangle (1).png";
import rectangle3 from "../public/images/home/Rectangle (2).png";

function HowItWorks() {
    return (
        <section className={styles.worksSection}>
            <div className="container">

                {/* Section heading */}
                <div className={styles.sectionHeading}>
                    <span className={styles.headingLabel}>
                        SIMPLE & SMART
                    </span>

                    <h1>
                        How It <span>Works</span>
                    </h1>

                    <p>
                        Your perfect trip, planned in three simple steps.
                    </p>
                </div>

                {/* Step 1 */}
                <div className={styles.workRow}>
                    <div className={styles.imageColumn}>
                        <div className={styles.imageBox}>
                            <Image
                                src={rectangle}
                                alt="Personalized travel planning"
                                className={styles.workImage}
                                sizes="(max-width: 767px) 100vw, 60vw"
                            />
                        </div>
                    </div>

                    <div className={styles.textColumn}>
                        <div className={styles.stepNumber}>01</div>

                        <div className={styles.workText}>
                            <span className={styles.stepLabel}>
                                PERSONALIZED PLANNING
                            </span>

                            <h2>
                                Your Needs,
                                <br />
                                <span>Our Magic</span>
                            </h2>

                            <p>
                                Share your trip requirements to feed our
                                magical recommendation algorithm.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Step 2 */}
                <div className={`${styles.workRow} ${styles.reverseRow}`}>
                    <div className={styles.textColumn}>
                        <div className={styles.stepNumber}>02</div>

                        <div className={styles.workText}>
                            <span className={styles.stepLabel}>
                                CUSTOMIZE YOUR JOURNEY
                            </span>

                            <h2>
                                Start Customizing
                                <br />
                                <span>Your Itinerary</span>
                            </h2>

                            <p>
                                Choose from a variety of stays and activities
                                according to your interests and budget.
                            </p>
                        </div>
                    </div>

                    <div className={styles.imageColumn}>
                        <div className={`${styles.imageBox} ${styles.phoneImageBox}`}>
                            <Image
                                src={rectangle1}
                                alt="Customize your travel itinerary"
                                className={styles.phoneImage}
                                sizes="(max-width: 767px) 85vw, 35vw"
                            />
                        </div>
                    </div>
                </div>

                {/* Step 3 */}
                <div className={styles.workRow}>
                    <div className={styles.imageColumn}>
                        <div className={styles.imageBox}>
                            <Image
                                src={rectangle3}
                                alt="Travel booking and trip management"
                                className={styles.workImage}
                                sizes="(max-width: 767px) 100vw, 60vw"
                            />
                        </div>
                    </div>

                    <div className={styles.textColumn}>
                        <div className={styles.stepNumber}>03</div>

                        <div className={styles.workText}>
                            <span className={styles.stepLabel}>
                                EASY BOOKING
                            </span>

                            <h2>
                                Tap Once
                                <br />
                                <span>& Book It All</span>
                            </h2>

                            <p>
                                Manage your stay, activities and transport
                                bookings conveniently in one place.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default HowItWorks;

