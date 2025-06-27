import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const FaqPage = () => {
    return (
        <>
            <Header />

            <main className="faq-container">
                <h1 className="faq-title">
                    To Answer Some Common Questions:
                </h1>

            <section className="faq-section">
                    <h2>Q: <strong>What can I find on this site?</strong></h2>
                    <p>
                        A: This site showcases crochet creations, inspiration, and helpful resources. You'll find photos of finished projects, pattern recommendations, and possibly some behind-the-scenes process shots.
                    </p>

                    <h2>Q: <strong>Is this a shop?</strong></h2>
                    <p>
                        A: Not at the moment! Right now, the site is for display and inspiration. If shopping or commissions become available, it'll be clearly marked in the menu or homepage.
                    </p>

                    <h2>Q: <strong>Can I contact you through this site?</strong></h2>
                    <p>
                        A: Yes! Whether you have a question, want to share your own work, or just say hi, you can use the E-Mail provided in the About Us!
                    </p>

                    <h2>Q: <strong>What’s the goal of the website?</strong></h2>
                    <p>
                        A: To create a cozy, visual space for crochet lovers. Whether you’re just curious or already deep into yarn crafts, this site is meant to be a calm and inspiring corner of the internet.
                    </p>

                    <h2>Q: <strong>Will the site change over time?</strong></h2>
                    <p>
                        A: Definitely. I plan to keep adding new projects and maybe even some patterns or blog posts. So check back once in a while!
                    </p>
                </section>

                <h3 style={{ textAlign: "center", margin: "3rem 0 1rem" }}>Behind The Stitches</h3>

                <section className="behind-the-stitches">
                    <h2>Q: <strong>Why did you create this website?</strong></h2>
                    <p>
                        A: I made this website to share my love for crochet and give my creations a little online home. It's a mix of passion project and digital portfolio — a place where people can see what I’ve made and maybe get inspired to pick up a hook themselves!
                    </p>

                    <h2>Q: <strong>What inspired you to start crocheting?</strong></h2>
                    <p>
                        A: I’ve always loved working with my hands and creating things from scratch. Crochet feels calming, creative, and nostalgic all at once. I started during lockdown in 2020, and I’ve been hooked ever since.
                    </p>
                </section>
            </main>

            <Footer />
        </>
    );
};

export default FaqPage;
