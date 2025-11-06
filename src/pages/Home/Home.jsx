import React, { useState, useEffect, Suspense, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import styles from "./Home.module.css";
import heroVideo from "../../assets/walkthrough.mp4";
import amenitiesVideo from "../../assets/walkthrough.mp4";
import aboutimg1 from '../../assets/Instagram post - 1.jpg';
import { FaRoad, FaChild, FaWalking } from "react-icons/fa";
import { MdWaterDrop, MdElectricBolt } from "react-icons/md";
import { GiBrickWall, GiWaterRecycling, GiWaterfall } from "react-icons/gi";
import layoutimg from '../../assets/layout1.jpg';
import layoutimg2 from '../../assets/layout2.jpg';
import WhyChoose from "../Choose/Choose";
import QualityWork from "../Qualitywork/QualityWork";
import UpcomingProjects from "../UpcomingProject/UpcomingProject";
import BookingSteps from "../BookingSteps/BookingSteps";
import SanctioningProcess from "../SanctionProcess/SanctioningProcess";
import BankLoanProcess from "../BankLoanProcess/BankLoanProcess";
import { MdOutlinePriceChange } from "react-icons/md";
import { databases } from "../../appwrite";
import { FaSpinner } from "react-icons/fa";
import LazySection from "../LazySection";

const taglines = [
  "Your Dream Begins with the Perfect Plot.",
  "Designing the Future You Deserve.",
  "Live Where Life Feels Right.",
  "Plots That Grow with Your Dreams.",
  "Find Your Place in the Perfect Space."
];

const AnimatedTaglines = () => {
  const [index, setIndex] = React.useState(0);
  React.useEffect(() => {
    const interval = setInterval(() => setIndex(prev => (prev + 1) % taglines.length), 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <motion.div
      key={taglines[index]}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 1 }}
      className={styles.heroTagline}
    >
      {taglines[index]}
    </motion.div>
  );
};

const amenitiesList = [
  { icon: <FaRoad />, title: "Cement Roads" },
  { icon: <GiWaterfall />, title: "Sewer Lines" },
  { icon: <MdWaterDrop />, title: "Water Line" },
  { icon: <MdElectricBolt />, title: "Electrification & Street Lights" },
  { icon: <FaChild />, title: "Children's Play Area & Garden" },
  { icon: <GiWaterRecycling />, title: "Sewage Treatment Plants (STP)" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const overlaySlide = {
  hidden: { x: "-100%", opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 1, ease: "easeInOut" } },
};

const tableData = [
  { id: 1, layout: "Van Anand ", location: "Behind Podar International School, Godhni", area: "2 acres", launchYear:"₹3000", status: "Sold", img: layoutimg },
  // { id: 2, layout: "Saraswati Nagri 2", location: "Bokhara Square, near Godhni", area: "7.5 acres", launchYear: "₹3000", status: "Sold", img: layoutimg2 },
  // { id: 3, layout: "Saraswati Nagri 3", location: "Bokhara Square, near Tuli International School", area: "11 acres", launchYear: "₹3000", status: "Available", img: layoutimg },
  // { id: 4, layout: "Saraswati Nagri 4", location: "Bokhara Square, near Tuli International School", area: "11 acres", launchYear:"₹3000", status: "Available", img: layoutimg2 },
  // { id: 5, layout: "Saraswati Nagri 5", location: "Bokhara Square, near Tuli International School", area: "11 acres", launchYear: "₹3000", status: "Available", img: layoutimg },
  // { id: 6, layout: "Saraswati Nagri 6", location: "Lonara, beside Jhulelal Engineering College", area: "3.25 acres", launchYear:"₹2000", status: "Available", img: layoutimg2 },
  // { id: 7, layout: "Saraswati Nagri 7", location: "Lonara, beside Central India College of Nursing", area: "4.5 acres", launchYear: "₹2000", status: "Sold", img: layoutimg },
  // { id: 8, layout: "Saraswati Nagri 8", location: "Lava, near Dabha & Wadi", area: "2.5 acres", launchYear: "₹2000", status: "Available", img: layoutimg2 },
  // { id: 9, layout: "Saraswati Nagri 9", location: "Godhani", area: "2 acres", launchYear: " ₹2250 ", status: "Available", img: layoutimg },
  // { id: 10, layout: "Saraswati Nagri 10", location: " Lonara", area: "1.5 acres", launchYear: "₹2000", status: "Sold", img: layoutimg2 },
  // { id: 11, layout: "Saraswati Nagri 11", location: "Central India College, Lonara", area: "4.25 acres", launchYear: "₹2450", status: "Sold", img: layoutimg },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [buffered, setBuffered] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateBuffer = () => {
      if (video.buffered.length > 0) {
        const bufferedEnd = video.buffered.end(video.buffered.length - 1);
        const duration = video.duration;
        const percent = (bufferedEnd / duration) * 100;
        setBuffered(percent);
      }
    };

    const onCanPlay = () => setLoading(false);

    video.addEventListener("progress", updateBuffer);
    video.addEventListener("canplay", onCanPlay);

    return () => {
      video.removeEventListener("progress", updateBuffer);
      video.removeEventListener("canplay", onCanPlay);
    };
  }, []);

  const slides = [
    {
      id: 0,
      welcome: '- Discover Your Dream Home',
      title: 'Welcome To Van Anand',
      subtitle: ' Transforming Spaces, Transforming Lives ',
      description: 'By Pushpjyoti Infraventure PVT. LTD.',
      stats: [
        { value: 'Explore Layout', icon: '🔍' },
        { value: 'Get in Touch', icon: '📞' }
      ],
      address: '400 896',
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentContent = slides[currentSlide];
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = React.useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev + 2 >= tableData.length ? 0 : prev + 2
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [tableData.length]);

  const fadeInUp = { hidden: { opacity: 0, y: 50 }, visible: i => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 1 } }) };

  return (
    <div className={styles.homeContainer}>
      {/* Hero Section - Full Video Background with Overlay Text Panel Sliding from Left */}
      <section className={styles.heroSection}>
        <div className={styles.videoBackground}>
          {loading && (
            <div className={styles.videoLoader}>
              <FaSpinner className={styles.spinnerIcon} />
              <p>Loading Video...</p>
            </div>
          )}

          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className={`${styles.heroVideo} ${loading ? styles.hiddenVideo : ""}`}
            onLoadedData={() => setLoading(false)}
          >
            <source src='https://fra.cloud.appwrite.io/v1/storage/buckets/68ece1ef00083478df97/files/6909ca79002d23169eda/view?project=68ece1d1000abe9952c0&mode=user' type="video/mp4" />
          </video>
        </div>

        <motion.div 
          className={styles.textOverlay}
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        >
          <motion.div
            key={`welcome-${currentSlide}`}
            className={styles.welcomeBox}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className={styles.welcomeText}>{currentContent.welcome}</span>
          </motion.div>

          <motion.h1
            key={`title-${currentSlide}`}
            className={styles.mainTitle}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {currentContent.title}<br />
            <span className={styles.subtitle}>{currentContent.subtitle}</span>
          </motion.h1>

          <motion.p
            key={`desc-${currentSlide}`}
            className={styles.description1}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {currentContent.description}
          </motion.p>

          <div className={styles.statsContainer}>
            {currentContent.stats.map((stat, index) => (
              <motion.div
                key={`stat-${currentSlide}-${index}`}
                className={styles.statBox}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <span className={styles.statIcon}>{stat.icon}</span>
                <span>{stat.value}</span>
              </motion.div>
            ))}
          </div>

          <motion.button
            className={styles.ctaButton}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            // onClick={() => navigate("/our-layouts")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Our Layouts
          </motion.button>

          <div className={styles.dots}>
            {slides.map((_, index) => (
              <div
                key={index}
                className={`${styles.dot} ${currentSlide === index ? styles.active : ''}`}
                onClick={() => goToSlide(index)}
              ></div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* About Section - Clean Layout with Timeline-like Mission/Vision */}
      <section id="about" className={styles.aboutSection}>
        <div className={styles.container}>
          <motion.div className={styles.aboutHeader} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeInUp} custom={1} className={styles.sectionTitle}>
              About Van Anand
            </motion.h2>
            <motion.p variants={fadeInUp} custom={2} className={styles.sectionDesc}>
              Strategically located within 15 km of Nagpur's Zero Mile, our layouts offer unparalleled convenience, appreciation potential, and a superior lifestyle.
            </motion.p>
          </motion.div>

          <div className={styles.aboutGrid}>
            <motion.div className={styles.aboutText} variants={fadeInUp} custom={3}>
              <p className={styles.aboutPara}>
                We build more than plots—we foster communities rooted in trust, sustainability, and enduring value. Join us in shaping a brighter tomorrow.
              </p>
              {/* <div className={styles.quoteBlock}>
                <p className={styles.quote}>&ldquo;Saraswati Nagri se judiye, apna bhavishya bright aur safe banaiye.&rdquo;</p>
              </div> */}
              <div className={styles.missionVision}>
                <div className={styles.item}>
                  <h3 className={styles.itemTitle}>Our Mission</h3>
                  <p>Transform raw land into planned communities that deliver comfort, sustainability, and long-term value.</p>
                </div>
                <div className={styles.item}>
                  <h3 className={styles.itemTitle}>Our Vision</h3>
                  <p>Become the premier name in land development, renowned for quality, transparency, and client satisfaction.</p>
                </div>
              </div>
            </motion.div>

            <motion.div className={styles.aboutImages} variants={fadeInUp} custom={4}>
              <img src={aboutimg1} alt="About Saraswati Nagri" className={styles.aboutImg} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Amenities Section - Card-based Grid with Minimal Hover */}
      {/* <Suspense fallback={<div className={styles.sectionLoader}>Loading...</div>}>
        <LazySection>
          <section className={styles.amenitiesSection} id="amenities">
            <div className={styles.container}>
              <motion.h2 className={styles.sectionTitle} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={1}>
                Amenities
              </motion.h2>
              <motion.p className={styles.sectionDesc} variants={fadeInUp} custom={2}>
                Thoughtfully crafted features designed to elevate everyday living with modern infrastructure and green spaces.
              </motion.p>

              <div className={styles.amenitiesGrid}>
                {amenitiesList.map((item, i) => (
                  <motion.div
                    key={i}
                    className={styles.amenityCard}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className={styles.iconWrapper}>
                      {item.icon}
                    </div>
                    <h4 className={styles.amenityTitle}>{item.title}</h4>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </LazySection>
      </Suspense> */}

      <Suspense fallback={<div className={styles.sectionLoader}>Loading...</div>}>
        <LazySection>
          <QualityWork />
        </LazySection>
      </Suspense>

      {/* Premium Layouts - Clean Masonry Grid */}
      <section className={styles.premiumSection}>
        <div className={styles.container}>
          <motion.div className={styles.sectionHeader} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeInUp} custom={1} className={styles.sectionTitle}>
              Premium Layouts
            </motion.h2>
            <motion.p variants={fadeInUp} custom={2} className={styles.sectionDesc}>
              Curated selections of layouts combining architectural elegance with contemporary amenities for discerning lifestyles.
            </motion.p>
          </motion.div>

          <Suspense fallback={<div className={styles.sectionLoader}>Loading...</div>}>
            <LazySection>
              <div className={styles.layoutsGrid}>
                {tableData.slice(0, 6).map((row, i) => (
                  <motion.article
                    key={row.id}
                    className={styles.layoutCard}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className={styles.cardImageWrapper}>
                      <img src={row.img} alt={row.layout} className={styles.cardImg} />
                      <span className={`${styles.statusTag} ${row.status === 'Available' ? styles.available : styles.sold}`}>
                        {row.status}
                      </span>
                    </div>
                    <div className={styles.cardBody}>
                      <h3 className={styles.cardTitle}>{row.layout}</h3>
                      <ul className={styles.cardMeta}>
                        <li><strong>Location:</strong> {row.location}</li>
                        <li><strong>Area:</strong> {row.area}</li>
                        <li><strong>Price:</strong> {row.launchYear}/sqft</li>
                      </ul>
                      <button className={styles.viewBtn} onClick={() => navigate('/our-layouts')}>
                        View Details
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            </LazySection>
          </Suspense>
        </div>
      </section>

      <Suspense fallback={<div className={styles.sectionLoader}>Loading...</div>}>
        {/* <LazySection>
          <UpcomingProjects />
        </LazySection> */}

        <LazySection>
          <BookingSteps />
        </LazySection>

        <LazySection>
          <SanctioningProcess />
        </LazySection>

        <LazySection>
          <BankLoanProcess />
        </LazySection>

        <LazySection>
          <WhyChoose />
        </LazySection>
      </Suspense>

      {/* Contact Section - Minimalist with Focus on CTA */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <motion.h2 className={styles.sectionTitle} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={1}>
            Ready to Begin?
          </motion.h2>
          <motion.p className={styles.sectionDesc} variants={fadeInUp} custom={2}>
            Connect with us to explore opportunities tailored to your vision.
          </motion.p>

          <div className={styles.ctaGrid}>
            <motion.button className={styles.ctaBtn} variants={fadeInUp} custom={3} whileHover={{ scale: 1.02 }}>
              Schedule a Tour
            </motion.button>
            <motion.button className={styles.ctaBtn} variants={fadeInUp} custom={4} whileHover={{ scale: 1.02 }}>
              Download Brochure
            </motion.button>
            <motion.button className={styles.ctaBtn} variants={fadeInUp} custom={5} whileHover={{ scale: 1.02 }}>
              Contact Us
            </motion.button>
          </div>

          {/* <motion.div className={styles.contactInfo} variants={fadeInUp} custom={6}>
            <p>📞 +91 9823388866 | 📧 info@saraswatinagri.com</p>
          </motion.div> */}
        </div>
      </section>
    </div>
  );
};

export default Home;