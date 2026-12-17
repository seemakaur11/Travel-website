
import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import styles from "../../styles/BlogArticle.module.css";

const articles = {
    1: {
        category: "Travel Planning",
        title: "10 Essential Travel Planning Tips",
        content: [
            "Good travel planning helps make a journey more organized and comfortable. Before starting a trip, it is useful to understand the destination, available time, budget and personal interests.",
            "Start by selecting a destination that matches your interests and travel requirements. Consider the duration of the trip and the activities you would like to experience.",
            "Preparing a realistic budget is another important part of travel planning. A proper budget helps you manage your expenses and avoid unnecessary financial pressure during the journey.",
            "Finally, prepare an organized itinerary. Smart Traveller helps users collect their travel preferences and generate a personalized itinerary based on the information provided."
        ],
    },

    2: {
        category: "Budget Travel",
        title: "How to Plan a Budget-Friendly Trip",
        content: [
            "A well-planned budget can make travel more comfortable and enjoyable. Before starting your journey, decide how much you are willing to spend.",
            "Divide your budget according to important travel requirements such as transportation, accommodation, food and activities.",
            "Avoid unnecessary expenses and prioritize the experiences that are most important to you.",
            "Smart Traveller allows users to provide their preferred travel budget while planning a trip, helping create a more personalized travel plan."
        ],
    },

    3: {
        category: "Packing Guide",
        title: "Complete Travel Packing Guide",
        content: [
            "Packing properly can save time and make travelling more convenient. The things you pack should depend on the destination, weather, trip duration and planned activities.",
            "Prepare a basic checklist before packing. Include essential clothes, personal items, documents, medicines if required and electronic accessories.",
            "Avoid carrying unnecessary items because excess luggage can make travelling difficult.",
            "A simple and organized packing plan helps travellers focus more on enjoying their journey."
        ],
    },

    4: {
        category: "Itinerary",
        title: "How to Create a Better Travel Itinerary",
        content: [
            "An itinerary provides a structured plan for a trip. It helps travellers understand what they can do during different parts of their journey.",
            "A good itinerary should consider the destination, available time, travel interests and budget.",
            "Activities should be arranged realistically so that the traveller has enough time to move between locations and enjoy each experience.",
            "Smart Traveller generates an organized itinerary based on the information entered by the user during the trip planning process."
        ],
    },

    5: {
        category: "Travel Safety",
        title: "Important Travel Safety Tips",
        content: [
            "Travel safety is an important part of responsible trip planning. Travellers should keep their important documents and personal belongings secure.",
            "It is useful to share basic travel information with a trusted person and remain aware of the surroundings.",
            "Travellers should also plan their journey carefully and avoid taking unnecessary risks.",
            "Following simple safety practices can help make a trip more comfortable and enjoyable."
        ],
    },

    6: {
        category: "Destinations",
        title: "How to Choose the Right Travel Destination",
        content: [
            "Choosing the right destination is one of the first steps in planning a successful trip.",
            "Travellers should consider their interests, available budget, trip duration and the type of experience they want.",
            "For example, a person interested in adventure activities may prefer a destination offering hiking, camping or offroading opportunities.",
            "Smart Traveller collects user interests and other trip information so that the travel plan can be personalized according to the user's requirements."
        ],
    },
};

function BlogArticle() {
    const router = useRouter();

    const { id } = router.query;

    const article = articles[id];

    if (!router.isReady) {
        return (
            <div className={styles.loading}>
                Loading article...
            </div>
        );
    }

    if (!article) {
        return (
            <div className={styles.page}>
                <Navbar />

                <main className={styles.notFound}>
                    <h1>Article Not Found</h1>

                    <p>
                        Sorry, the article you are looking for does not exist.
                    </p>

                    <Link href="/blog" className={styles.backButton}>
                        ← Back to Blog
                    </Link>
                </main>

                <Footer />
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <Navbar />

            <main>
                <section className={styles.articleHero}>
                    <div className={styles.articleHeroContent}>
                        <p>{article.category}</p>

                        <h1>{article.title}</h1>

                        <span>
                            Smart Traveller Travel Guide
                        </span>
                    </div>
                </section>

                <section className={styles.articleSection}>
                    <article className={styles.articleContent}>
                        {article.content.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}

                        <div className={styles.articleActions}>
                            <Link
                                href="/"
                                className={styles.primaryButton}
                            >
                                Plan Your Trip
                            </Link>

                            <Link
                                href="/blog"
                                className={styles.secondaryButton}
                            >
                                ← Back to Blog
                            </Link>
                        </div>
                    </article>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default BlogArticle;

