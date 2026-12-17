
import React from "react";
import Image from "next/image";
import Link from "next/link";

import styles from "../styles/happeningNow.module.css";

import image1 from "../public/images/home/Rectangle 4554.png";
import image2 from "../public/images/home/Rectangle 4557.png";
import rightarrow from "../public/images/home/Arrow - Right 2.png";

function HappeningNow() {
    return (
        <section className={styles.happeningSection}>
            <div className="container">

                <div className={styles.sectionHeading}>
                    <span className={styles.headingLabel}>
                        TRENDING EXPERIENCES
                    </span>

                    <h1>
                        Happening <span>Now.....</span>
                    </h1>

                    <p>
                        Explore the latest travel experiences,
                        handpicked just for you.
                    </p>
                </div>

                <div className={styles.tripsGrid}>

                    {/* Large featured trip */}
                    <article className={styles.featuredCard}>
                        <div className={styles.featuredImage}>
                            <Image
                                src={image1}
                                alt="BBQ at hidden waterfall"
                                fill
                                sizes="(max-width: 767px) 100vw, 25vw"
                                className={styles.tripImage}
                            />
                        </div>

                        <div className={styles.featuredContent}>
                            <span className={styles.category}>
                                FOOD & NATURE
                            </span>

                            <h2>BBQ at hidden waterfall</h2>

                            <p>
                                Sizzling hot munchies out of barbecue,
                                in the middle of nowhere waterfall.
                            </p>

                            <Link
                                href="/tripOne"
                                className={styles.planLink}
                            >
                                <span>Plan your Trip</span>

                                <Image
                                    src={rightarrow}
                                    width={22}
                                    height={22}
                                    alt=""
                                />
                            </Link>
                        </div>
                    </article>

                    {/* Second trip */}
                    <article className={styles.secondaryCard}>
                        <div className={styles.secondaryImage}>
                            <Image
                                src={image2}
                                alt="Riverside camping at Kasol"
                                fill
                                sizes="(max-width: 767px) 100vw, 35vw"
                                className={styles.tripImage}
                            />
                        </div>

                        <div className={styles.secondaryContent}>
                            <span className={styles.category}>
                                CAMPING
                            </span>

                            <h2>Riverside camping at Kasol</h2>

                            <p>
                                A bad day camping is still better
                                than a good day working.
                            </p>

                            <Link
                                href="/tripOne"
                                className={styles.planLink}
                            >
                                <span>Plan your Trip</span>

                                <Image
                                    src={rightarrow}
                                    width={22}
                                    height={22}
                                    alt=""
                                />
                            </Link>
                        </div>
                    </article>

                </div>
            </div>
        </section>
    );
}

export default HappeningNow;

