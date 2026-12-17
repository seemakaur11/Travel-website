import Head from "next/head";
import DreamCall from "../components/dreamCall";
import Footer from "../components/footer";
import FullyFurnished from "../components/fullyFurnished";
import HappeningNow from "../components/happeningNow";
import HowItWorks from "../components/howItWorks";
import Navbar from "../components/navbar";
import PlanTrip from "../pages/planTrip";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Smart Traveller | Your Perfect Travel Planning Site</title>
        <meta
          name="description"
          content="Smart Traveller helps you plan your perfect trip."
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, shrink-to-fit=no"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navbar />
      <PlanTrip />
      <FullyFurnished />
      <DreamCall />
      <HappeningNow />
      <HowItWorks />
      <Footer />
    </div>
  );
}
