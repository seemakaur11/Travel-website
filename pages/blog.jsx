
import React from "react";
import Link from "next/link";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import styles from "../styles/Blog.module.css";

const articles = [
    {
        id: 1,
        category: "Travel Planning",
        title: "10 Essential Travel Planning Tips",
        description:
            "Learn simple and practical tips to organize your trip, manage your preferences and make your travel experience smoother.",
    },
    {
        id: 2,
        category: "Budget Travel",
        title: "How to Plan a Budget-Friendly Trip",
        description:
            "Understand how to plan your travel expenses and make better use of your available travel budget.",
    },
    {
        id: 3,
        category: "Packing Guide",
        title: "Complete Travel Packing Guide",
        description:
            "Discover useful packing tips and learn what to consider before preparing your luggage for a trip.",
    },
    {
        id: 4,
        category: "Itinerary",
        title: "How to Create a Better Travel Itinerary",
        description:
            "A well-organized itinerary can make your trip easier. Learn the important things to consider while planning your schedule.",
    },
    {
        id: 5,
        category: "Travel Safety",
        title: "Important Travel Safety Tips",
        description:
            "Follow these basic travel safety practices to make your journey more comfortable and responsible.",
    },
    {
        id: 6,
        category: "Destinations",
        title: "How to Choose the Right Travel Destination",
        description:
            "Learn how your interests, budget, available time and travel preferences can help you select a suitable destination.",
    },
];

function Blog() {
    return (
        <div className={styles.page}>
            <Navbar />

            <main>
                {/* Hero Section */}
                <section className={styles.hero}>
                    <div className={styles.heroContent}>
                        <p className={styles.smallTitle}>
                            SMART TRAVELLER BLOG
                        </p>

                        <h1>Travel Smarter. Explore Better.</h1>

                        <p>
                            Discover useful travel tips, planning guides and
                            ideas to make your journeys more organized and
                            enjoyable.
                        </p>
                    </div>
                </section>

                {/* Articles Section */}
                <section className={styles.blogSection}>
                    <div className={styles.container}>
                        <div className={styles.heading}>
                            <p>TRAVEL INSIGHTS</p>

                            <h2>Explore Our Travel Guides</h2>

                            <span>
                                Helpful information to support you before and
                                during your travel planning journey.
                            </span>
                        </div>

                        <div className={styles.articleGrid}>
                            {articles.map((article) => (
                                <article
                                    className={styles.articleCard}
                                    key={article.id}
                                >
                                    <div className={styles.articleIcon}>
                                        {article.id === 1 && "🗺️"}
                                        {article.id === 2 && "💰"}
                                        {article.id === 3 && "🎒"}
                                        {article.id === 4 && "📅"}
                                        {article.id === 5 && "🛡️"}
                                        {article.id === 6 && "📍"}
                                    </div>

                                    <div className={styles.category}>
                                        {article.category}
                                    </div>

                                    <h3>{article.title}</h3>

                                    <p>{article.description}</p>

                                    <Link
                                        href={`/blog/${article.id}`}
                                        className={styles.readMore}
                                    >
                                        Read More →
                                    </Link>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className={styles.cta}>
                    <div className={styles.ctaContent}>
                        <p>READY FOR YOUR NEXT JOURNEY?</p>

                        <h2>
                            Plan your personalized trip with Smart Traveller.
                        </h2>

                        <div className={styles.ctaButtons}>
                            <Link
                                href="/"
                                className={styles.primaryButton}
                            >
                                Plan Your Trip
                            </Link>

                            <Link
                                href="/myTrips"
                                className={styles.secondaryButton}
                            >
                                My Trips
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Blog;

