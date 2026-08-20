import Hero from "@/components/home/Hero";
import ExploreGrid from "@/components/home/ExploreGrid";
import MusicFeature from "@/components/home/MusicFeature";
import LearningFeature from "@/components/home/LearningFeature";
import WatchFeature from "@/components/home/WatchFeature";
import StoriesFeature from "@/components/home/StoriesFeature";
import TourismFeature from "@/components/home/TourismFeature";
import HeritageFeature from "@/components/home/HeritageFeature";
import JournalFeature from "@/components/home/JournalFeature";
import ContributionFeature from "@/components/home/ContributionFeature";
import SectionHeading from "@/components/home/SectionHeading";

export default function Home() {
  return (
    <>
      <main>
        <Hero />

        {/* Explore */}
        <section id="explore" className="angon-home-section">
          <div className="angon-container py-24 md:py-36">

            <SectionHeading
              eyebrow="Explore Angon"
              title="একটি জায়গা, যেখানে বাংলাকে নতুন করে আবিষ্কার করা যায়।"
              description="গান থেকে গল্প, বাদ্যযন্ত্র থেকে ভ্রমণ—বাংলার দৃশ্যমান ও অদৃশ্য সাংস্কৃতিক সম্পদের একটি জীবন্ত সংগ্রহ।"
            />

            <ExploreGrid />

          </div>
        </section>

        <MusicFeature />

        <LearningFeature />

        <WatchFeature />

        <StoriesFeature />

        <TourismFeature />

        <HeritageFeature />

        <JournalFeature />

        <ContributionFeature />
      </main>
    </>
  );
}
