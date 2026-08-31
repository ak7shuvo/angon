import HomeIntro from "@/components/home/HomeIntro";
import MusicPanel from "@/components/home/MusicPanel";
import LearningPanel from "@/components/home/LearningPanel";
import WatchPanel from "@/components/home/WatchPanel";
import JournalPanel from "@/components/home/JournalPanel";
import TourismPanel from "@/components/home/TourismPanel";
import HeritagePanel from "@/components/home/HeritagePanel";
import ContributionPanel from "@/components/home/ContributionPanel";

export default function Home() {
  return (
    <main>
      <HomeIntro />
      <MusicPanel />
      <LearningPanel />
      <WatchPanel />
      <JournalPanel />
      <TourismPanel />
      <HeritagePanel />
      <ContributionPanel />
    </main>
  );
}
