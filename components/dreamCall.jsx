
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Carousel from "react-multi-carousel";
import Popup from "reactjs-popup";

import styles from "../styles/dreamCall.module.css";

import "react-multi-carousel/lib/styles.css";
import "reactjs-popup/dist/index.css";

import slider1 from "../public/images/home/slider1.jpg";
import slider2 from "../public/images/home/slider2.png";
import slider3 from "../public/images/home/slider3.png";

import group3 from "../public/images/home/Rectangle 4566.png";
import group4 from "../public/images/home/Rectangle 4567.png";
import circle from "../public/images/home/Ellipse 293.png";

function DreamCall() {
    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 1400 },
            items: 3,
        },
        desktop: {
            breakpoint: { max: 1400, min: 992 },
            items: 3,
        },
        tablet: {
            breakpoint: { max: 992, min: 600 },
            items: 2,
        },
        mobile: {
            breakpoint: { max: 600, min: 0 },
            items: 1,
        },
    };

    const popupOne = (url) => {
        if (typeof window !== "undefined") {
            window.open(url, "_blank", "noopener,noreferrer");
        }
    };

    const trips = [
        {
            image: slider1,
            title: "Offbeat Autumn Manali Trip",
            label: "VIEW ITINERARY",
            url: "https://drive.google.com/file/d/1Kzp-FsRHKG6z-FjjxuerPJ-1nmW_Okpj/view",
        },
        {
            image: slider2,
            title: "Explore the Beauty of Manali",
            label: "MANALI",
            popup: true,
        },
        {
            image: slider3,
            title: "Kasol - Manali Weekend Gateway",
            label: "VIEW ITINERARY",
            url: "https://drive.google.com/file/d/1YZx_IcOmylGlcp8WN0pkqK82ARXiJ8Wg/view",
        },
    ];

    return (
        <section className={styles.dreamSection}>
            <div className="container">
                <div className={styles.sectionHeading}>
                    <span className={styles.headingTop}>
                        YOUR NEXT ADVENTURE
                    </span>

                    <h2>
                        Don’t call it a dream,
                        <br />
                        <span>call it a plan.</span>
                    </h2>

                    <p>
                        Check out these trending attractions and find
                        inspiration for your next journey.
                    </p>
                </div>

                <Carousel
                    responsive={responsive}
                    infinite={false}
                    swipeable
                    draggable
                    keyBoardControl
                    arrows
                    showDots
                    autoPlay={false}
                    containerClass={styles.carouselContainer}
                    itemClass={styles.carouselItem}
                >
                    {trips.map((trip, index) => {
                        const card = (
                            <div className={styles.tripCard}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={trip.image}
                                        alt={trip.title}
                                        fill
                                        sizes="(max-width: 600px) 90vw, (max-width: 992px) 45vw, 30vw"
                                        className={styles.tripImage}
                                    />

                                    <span className={styles.imageBadge}>
                                        {index === 1
                                            ? "POPULAR DESTINATION"
                                            : "TRAVEL INSPIRATION"}
                                    </span>
                                </div>

                                <div className={styles.cardContent}>
                                    <h3>{trip.title}</h3>

                                    {trip.popup ? (
                                        <span className={styles.cardAction}>
                                            EXPLORE DESTINATION
                                            <span aria-hidden="true">
                                                {" "}→
                                            </span>
                                        </span>
                                    ) : (
                                        <button
                                            type="button"
                                            className={styles.itineraryButton}
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                popupOne(trip.url);
                                            }}
                                        >
                                            {trip.label}
                                            <span aria-hidden="true">
                                                {" "}↗
                                            </span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        );

                        if (trip.popup) {
                            return (
                                <div key={trip.title}>
                                    <Popup
                                        modal
                                        nested
                                        lockScroll
                                        className={styles.tripPopup}
                                        trigger={
                                            <button
                                                type="button"
                                                className={styles.cardTrigger}
                                                aria-label="Explore Manali trip"
                                            >
                                                {card}
                                            </button>
                                        }
                                    >
                                        {(close) => (
                                            <div className={styles.popupBody}>
                                                <button
                                                    type="button"
                                                    className={styles.closeButton}
                                                    onClick={close}
                                                    aria-label="Close popup"
                                                >
                                                    &times;
                                                </button>

                                                <div
                                                    className={
                                                        styles.popupImageGrid
                                                    }
                                                >
                                                    <div
                                                        className={
                                                            styles.popupImageLarge
                                                        }
                                                    >
                                                        <Image
                                                            src={group3}
                                                            alt="Manali mountain scenery"
                                                            fill
                                                            sizes="(max-width: 600px) 90vw, 60vw"
                                                        />
                                                    </div>

                                                    <div
                                                        className={
                                                            styles.popupImageSmall
                                                        }
                                                    >
                                                        <Image
                                                            src={group4}
                                                            alt="Manali travel view"
                                                            fill
                                                            sizes="(max-width: 600px) 90vw, 30vw"
                                                        />
                                                    </div>
                                                </div>

                                                <div
                                                    className={
                                                        styles.popupDetails
                                                    }
                                                >
                                                    <span
                                                        className={
                                                            styles.popupEyebrow
                                                        }
                                                    >
                                                        DISCOVER HIMACHAL
                                                    </span>

                                                    <h2>Explore Manali</h2>

                                                    <p>
                                                        Discover mountain
                                                        landscapes, scenic
                                                        escapes and memorable
                                                        travel experiences.
                                                    </p>

                                                    <ul
                                                        className={
                                                            styles.featureList
                                                        }
                                                    >
                                                        <li>
                                                            <Image
                                                                src={circle}
                                                                width={16}
                                                                height={16}
                                                                alt=""
                                                            />
                                                            Scenic mountain
                                                            destinations
                                                        </li>

                                                        <li>
                                                            <Image
                                                                src={circle}
                                                                width={16}
                                                                height={16}
                                                                alt=""
                                                            />
                                                            Plan a trip that
                                                            suits your interests
                                                        </li>
                                                    </ul>

                                                    <Link
                                                        href="/tripOne"
                                                        className={
                                                            styles.planButton
                                                        }
                                                        onClick={close}
                                                    >
                                                        Plan Your Trip
                                                        <span aria-hidden="true">
                                                            {" "}→
                                                        </span>
                                                    </Link>
                                                </div>
                                            </div>
                                        )}
                                    </Popup>
                                </div>
                            );
                        }

                        return (
                            <div key={trip.title}>
                                {card}
                            </div>
                        );
                    })}
                </Carousel>
            </div>
        </section>
    );
}

export default DreamCall;

