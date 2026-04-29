import React from 'react'
import "./Hero.css"
import PhoneMockup from './PhoneMockup';

const Hero = () => {

    const avatars = [
        "https://images.unsplash.com/photo-1599566150163-29194dcaad36",
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
        "https://images.unsplash.com/photo-1580489944761-15a19d654956",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80"
    ];

    return (
        <section className="hero-section">
            <div className="social-proof-row">
                <div className="avatar-group">
                    {avatars.map((src, i) => (
                        <img key={i} src={src} alt="user" />
                    ))}
                    <div className="avatar-more">
                        <span>8k+</span>
                    </div>
                </div>
                <span className="trusted-text">
                    Trusted by thousands of healthy families
                </span>
            </div>

            <h1 className="headline">
                The Safest Way to<br />
                Shop for Groceries
            </h1>

            <p className="subheading">
                Use the Olive Food Scanner App to Instantly Eliminate<br />
                Harmful Ingredients from Your Family's Diet and Get<br />
                Expert-Backed Food Insights
            </p>

            <div className="button-container">
                <a href="#" target="_blank" className="btn">
                    <svg viewBox="0 0 24 24" className="icon">
                        <path d="M15.079 5.999l.239 .012c1.43 .097 3.434 1.013 4.508 2.586a1 1 0 0 1 -.344 1.44c-.05 .028 -.372 .158 -.497 .217a4.15 4.15 0 0 0 -.722 .431c-.614 .461 -.948 1.009 -.942 1.694c.01 .885 .339 1.454 .907 1.846c.208 .143 .436 .253 .666 .33c.126 .043 .426 .116 .444 .122a1 1 0 0 1 .662 .942c0 2.621 -3.04 6.381 -5.286 6.381c-.79 0 -1.272 -.091 -1.983 -.315l-.098 -.031c-.463 -.146 -.702 -.192 -1.133 -.192c-.52 0 -.863 .06 -1.518 .237l-.197 .053c-.575 .153 -.964 .226 -1.5 .248c-2.749 0 -5.285 -5.093 -5.285 -9.072c0 -3.87 1.786 -6.92 5.286 -6.92c.297 0 .598 .045 .909 .128c.403 .107 .774 .26 1.296 .508c.787 .374 .948 .44 1.009 .44h.016c.03 -.003 .128 -.047 1.056 -.457c1.061 -.467 1.864 -.685 2.746 -.616l-.24 -.012z"></path>
                        <path d="M14 1a1 1 0 0 1 1 1a3 3 0 0 1 -3 3a1 1 0 0 1 -1 -1a3 3 0 0 1 3 -3z"></path>
                    </svg>
                    Download for iOS
                </a>
            </div>

            <div className="phoneWrapper">
                <PhoneMockup />
            </div>
        </section>
    )
}

export default Hero
