import React from 'react'
import "./PhoneMockup.css";

const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="#9ca3af" strokeWidth="1.5">
    <path d="M8 13.5S2 9.5 2 5.5A3.5 3.5 0 018 3.5a3.5 3.5 0 016 2c0 4-6 8-6 8z"/>
  </svg>
)

const ShareIcon = () => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="#9ca3af" strokeWidth="1.5">
    <circle cx="12" cy="3" r="1.5"/><circle cx="4" cy="8" r="1.5"/><circle cx="12" cy="13" r="1.5"/>
    <path d="M5.5 7l5-3M5.5 9l5 3"/>
  </svg>
)

/* Avocado mascot SVG */
const AvocadoMascot = () => (
  <svg width="28" height="28" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* body */}
    <ellipse cx="20" cy="23" rx="11" ry="13" fill="#7ab648"/>
    {/* inner lighter part */}
    <ellipse cx="20" cy="24" rx="7" ry="9" fill="#d4e8a2"/>
    {/* pit */}
    <ellipse cx="20" cy="26" rx="4" ry="4.5" fill="#b8864e"/>
    {/* top stem */}
    <path d="M20 10 C20 7 23 5 22 3" stroke="#5a8a2a" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    {/* eyes */}
    <circle cx="17" cy="18" r="1.2" fill="#1a1a1a"/>
    <circle cx="23" cy="18" r="1.2" fill="#1a1a1a"/>
    {/* smile */}
    <path d="M17 21 Q20 23 23 21" stroke="#1a1a1a" strokeWidth="1" strokeLinecap="round" fill="none"/>
    {/* cheeks */}
    <ellipse cx="15" cy="20" rx="1.5" ry="1" fill="#f87171" opacity="0.4"/>
    <ellipse cx="25" cy="20" rx="1.5" ry="1" fill="#f87171" opacity="0.4"/>
  </svg>
)

const PhoneMockup = () => {
  return (
    <div className="phoneScene">
      <div className="bgCardLeft" />
      <div className="bgCardRight" />

      <div className="phone">
        {/* Dynamic Island notch */}
        <div className="dynamicIsland" />

        <div className="screen">
          {/* Product image carousel area */}
          <div className="productImageCarousel">
            <img
              src="https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=400&q=80"
              alt="product"
              className="carouselMainImage"
            />
          </div>

          {/* Product card */}
          <div className="productCard">
            <div className="productImageBox">
              <img
                src="https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=100&q=80"
                alt="product thumb"
                className="productThumb"
              />
            </div>
            <div className="productInfo">
              <p className="productName">Sea Salt &amp; Vinegar Potato<br/>Crisps, Sea Salt &amp; Vinegar</p>
              <p className="productBrand">The Good Crisp Company</p>
              <div className="productActions">
                <div className="scoreBadge">
                  <span className="scoreDot" />
                  <span className="scoreNum">39/100</span>
                  <span className="scoreAvoid">Avoid</span>
                </div>
                <div className="actionIcons">
                  <HeartIcon />
                  <ShareIcon />
                </div>
              </div>
            </div>
          </div>

          {/* Oliver Says */}
          <div className="oliverSays">
            <div className="oliverHeader">
              <AvocadoMascot />
              <span className="oliverTitle">Oliver Says:</span>
            </div>
            <p className="oliverText">
              "This snack's low score is mainly due to the presence of processed sugars like maltodextrin and several additives that can be harmful, which doesn't align with your goal of avoiding processed foods and additives for your family."
            </p>
          </div>

          {/* Breakdown section */}
          <div className="breakdown">
            <p className="breakdownTitle">Breakdown</p>
          </div>
        </div>

        <div className="homeIndicator" />
      </div>
    </div>
  )
}

export default PhoneMockup
