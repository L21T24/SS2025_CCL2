import React from 'react';
import { Link } from 'react-router-dom';
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";



function HomePage() {
    return (
        <>
            <Header />
            <div className="welcome-note">
            <h1>Welcome To HookedOnIt!</h1>
            <p>A cozy space where creativity meets community. Share your crochet masterpieces, discover new patterns, and get inspired by makers from around the world.</p>
            </div>

            <div className="introduction">
                <div className="left-circle"></div>
                <p>In a world that moves fast, we’re all about slowing down — taking things stitch by stitch, loop by loop. This site is a little corner of the internet where creativity gets to breathe. Where old traditions meet fresh ideas. Whether you're just getting started or you've been crocheting for years, you're welcome here. HookedOnIt is made by makers, for makers. So grab your favorite hook, get comfy, and let’s get hooked — together.</p>
                <div className="right-circle"></div>
            </div>

            <div className="rules">
                <div className="rule1">
                    <img src="../src/assets/placeholder.png"/>
                    <p> <strong> Be Kind and Respectful </strong> <br/> every member with kindness. Encouragement and constructive feedback make this space better for everyone.</p>
                </div>
                <div className="rule2">
                    <img src="../src/assets/placeholder.png"/>
                    <p> <strong> Credit Where It’s Due </strong> <br/> Always credit original creators when sharing or adapting patterns. We grow stronger by lifting each other up. </p> </div>
                <div className="rule3">
                    <img src="../src/assets/placeholder.png"/>
                    <p><strong>Share Authentically </strong> <br/> Post your own work and be proud of your progress — whether you’re a beginner or a seasoned pro, every stitch tells a story.</p></div>
            </div>
            <p> Find all rules and guidlelines here </p>

            <Footer />
        </>
    );
}

export default HomePage;
