
import Image from "next/image";
import Link from "next/link";
import React from "react";
import styles from "../styles/footer.module.css";

import smart from "../public/images/home/Smart Traveller.png";
import media1 from "../public/images/home/Group 22067.png";
import media2 from "../public/images/home/Group 22068.png";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">

        <div className="row gy-4">

          {/* Brand Section */}
          <div className="col-lg-4 col-md-6">
            <div className={styles.brand}>
              <Link href="/" className={styles.logoLink}>
                <Image
                  src={smart}
                  width={180}
                  height={90}
                  alt="Smart Traveller Logo"
                  className={styles.logo}
                />
              </Link>

              <p className={styles.tagline}>
                Discover new destinations, plan memorable trips,
                and make every journey special.
              </p>
            </div>
          </div>

          {/* Explore */}
          <div className="col-lg-2 col-md-6">
            <h5 className={styles.heading}>Explore</h5>

            <ul className={styles.links}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/tripOne">Plan a Trip</Link></li>
              <li><Link href="/myTrips">My Trips</Link></li>
              <li><Link href="/blog">Travel Blog</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-lg-2 col-md-6">
            <h5 className={styles.heading}>Support</h5>

            <ul className={styles.links}>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/about">About Us</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          
{/* Social Media */}
<div className="col-lg-4 col-md-6">
  <h5 className={styles.heading}>Follow Our Journey</h5>

  <p className={styles.socialText}>
    Get inspired for your next adventure.
    Explore the world with Smart Traveller.
  </p>

  <div className={styles.socials}>
    <Image
      src={media2}
      width={42}
      height={42}
      alt="Instagram"
    />

    <Image
      src={media1}
      width={42}
      height={42}
      alt="LinkedIn"
    />
  </div>
</div>


        </div>

        {/* Copyright */}
        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} Smart Traveller.
            All rights reserved.
          </p>

          <p className={styles.bottomTagline}>
            Made for travellers, inspired by journeys.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
