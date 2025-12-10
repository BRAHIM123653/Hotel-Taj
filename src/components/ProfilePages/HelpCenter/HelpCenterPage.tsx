import React from "react";
import { HelpHero } from "./HelpHero";
import { FAQSection } from "./FAQSection";
import { ContactSupport } from "./ContactSupport";
import { FeedbackSection } from "./FeedbackSection";

const HelpCenterPage: React.FC = () => {
  return (
    <>
      <HelpHero />
      <FAQSection />
      <ContactSupport />
      <FeedbackSection />
    </>
  );
};

export default HelpCenterPage;
