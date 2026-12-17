
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Router from "next/router";
import logo from "../public/images/home/Group 18260.png";
import styles from "../styles/Navbar.module.css";

function Navbar() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error("Unable to read user data:", error);
            }
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("trip_id");
        localStorage.removeItem("trip_three");

        setUser(null);
        Router.push("/login");
    };

    return (
        <nav className={`${styles.navbar} navbar navbar-expand-lg fixed-top`}>
            <div className="container">

                <Link href="/" className={styles.brand}>
                    <Image
                        src={logo}
                        width={48}
                        height={48}
                        alt="Smart Traveller logo"
                        priority
                    />

                    <span className={styles.brandName}>
                        The Smart Traveller
                    </span>
                </Link>

                <button
                    className={`navbar-toggler ${styles.toggler}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapsibleNavbar"
                    aria-controls="collapsibleNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse justify-content-end"
                    id="collapsibleNavbar"
                >
                    <ul className={`navbar-nav ${styles.navLinks}`}>

                        <li className="nav-item">
                            <Link href="/myTrips" className={styles.navLink}>
                                My Trips
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link href="/contact" className={styles.navLink}>
                                Contact Us
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link href="/blog" className={styles.navLink}>
                                Blog
                            </Link>
                        </li>

                        {user ? (
                            <li className="nav-item">
                                <button
                                    onClick={handleLogout}
                                    className={styles.logoutButton}
                                >
                                    Logout
                                </button>
                            </li>
                        ) : (
                            <li className="nav-item">
                                <Link
                                    href="/login"
                                    className={styles.loginButton}
                                >
                                    Login
                                </Link>
                            </li>
                        )}

                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;

