import React from "react";
import PageTitle from "./PageTitle";

export default function About() {
  const h3Style = "text-lg font-semibold text-primary mb-2";
  const pStyle = "text-gray-600";

  return (
    <div className="max-w-[1152px] mx-auto px-6 py-8 font-primary">
      <PageTitle title="About Awesome Stickers" />
      
      <p className="leading-6 mb-8 text-gray-600">
        Welcome to{" "}
        <span className="text-lg font-semibold text-primary">
          Awesome Stickers
        </span>
        ! We believe that the best way to show off your personality is through
        the little things. Our mission is to provide you with high-quality,
        vibrant, and creative designs that help you express who you are.
      </p>

    
      <h2 className="text-2xl leading-[32px] font-bold text-primary mb-6">
        What Makes Us Awesome?
      </h2>

     
      <div className="space-y-8">
       
        <div>
          <h3 className={h3Style}>Built to Last</h3>
          <p className={pStyle}>
            Our stickers are crafted from premium, durable vinyl that's ready for any adventure. They're weatherproof, scratch-resistant, and designed to stick strong on laptops, water bottles, cars, and more without leaving a mess behind.
          </p>
        </div>

       
        <div>
          <h3 className={h3Style}>Endless Creativity</h3>
          <p className={pStyle}>
            Tired of the same old designs? So were we. Our collection is curated with unique artwork from talented creators, covering everything from pop culture and coding humor to minimalist art. There’s a perfect sticker here for every passion.
          </p>
        </div>

        
        <div>
          <h3 className={h3Style}>Your Satisfaction is Our Priority</h3>
          <p className={pStyle}>
            We're not happy unless you're happy. From the moment you browse our store to the day your stickers arrive, we are dedicated to providing a seamless and enjoyable experience. If you have any questions, our team is always here to help.
          </p>
        </div>

       
        <div>
          <h3 className={h3Style}>More Than Just Stickers</h3>
          <p className={pStyle}>
            Awesome Stickers is a community of creative minds and unique personalities. We're constantly adding new designs to our collection, inspired by you. Follow our journey and stay tuned for even more ways to express yourself!
          </p>
        </div>
      </div>
    </div>
  );
}
