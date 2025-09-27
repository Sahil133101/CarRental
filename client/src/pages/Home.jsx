import React from "react";
import Hero from "../component/Hero";

import FeaturedSection from "../component/FeaturedSection";
import Banner from "../component/Banner";
import Testimonial from "../component/Testimonial";
import NewsLetter from "../component/NewsLetter";
import Footer from "../component/Footer";

const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedSection />
      <Banner />
      <Testimonial />
      <NewsLetter />
      <Footer />
    </div>
  );
};

export default Home;
