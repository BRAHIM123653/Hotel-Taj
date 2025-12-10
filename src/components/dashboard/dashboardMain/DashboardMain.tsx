import React from "react";
import Hero from "./Hero";
import DashboardExperience from "./DashboardExperience";
import BookingControlPanel from "./BookingControlPanel";
import MoroccoStory from "./MoroccoStory";

import DashboardHeader from "./DashboardHeader";
import BookingOverview from "./MoroccoStory";
import StatsGrid from "./StatsGrid";
import TipsHighlights from "./TipsHighlights";
import { Client } from "./types";

interface DashboardMainProps {
  client: Client;
}

const DashboardMain: React.FC<DashboardMainProps> = ({ client }) => {
  return (
    <div className="p-5 md:p-8">
      <Hero />
      <DashboardExperience/>
      <BookingControlPanel/>
      <MoroccoStory/>
      
    </div>
  );
};

export default DashboardMain;
