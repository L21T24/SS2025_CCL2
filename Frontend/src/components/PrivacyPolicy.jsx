import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const PrivacyPolicy = () => {
    return (
        <>
            <Header />

            <main className="privacy-container">
                <h1 className="privacy-title">Privacy Policy</h1>
                <p className="privacy-updated">Last updated: June 24, 2025</p>

                <section className="privacy-section">
                    <h2>1. What Information We Collect</h2>
                    <p>
                        We collect personal information that you voluntarily provide when using this site. This includes:
                    </p>
                    <ul>
                        <li>Your email address and password during sign-up or login</li>
                        <li>Photos or other content you upload alongside your crochet patterns</li>
                    </ul>
                    <p>
                        We also use cookies to manage your login session and remember user preferences. These cookies may store session tokens or encrypted login data, depending on your browser settings.
                    </p>


                    <h2>2. How We Use Your Information</h2>
                    <p>
                        Your data is used to respond to inquiries, improve the website experience, and understand how visitors interact with the site. We do not sell, rent, or share your personal information for marketing.
                    </p>

                    <h2>3. Cookies & Tracking</h2>
                    <p>
                        We may use cookies or similar technologies to store preferences and analyze website traffic. You can disable cookies through your browser settings if you prefer.
                    </p>

                    <h2>4. Data Security</h2>
                    <p>
                        We take reasonable steps to protect your data, but no system is 100% secure. Please use the website with that understanding.
                    </p>

                    <h2>5. Your Rights</h2>
                    <p>
                        If you're in the EU or other regions with privacy laws, you may have rights to access, correct, delete, or object to how your data is used. You can contact us to exercise these rights.
                    </p>

                    <h2>6. Contact Us</h2>
                    <p>
                        If you have any questions about this Privacy Policy, please reach out:
                        <br />
                        <strong>Email:</strong> laetitia.toth@protonmail.com
                    </p>

                    <h2>7. Updates</h2>
                    <p>
                        This policy may be updated occasionally. The "Last updated" date at the top will always reflect the current version.
                    </p>
                </section>
            </main>

            <Footer />
        </>
    );
};

export default PrivacyPolicy;
