import HomePageRouter from "@/components/HomePageRouter";
import Phase1LandingPage from "@/components/landing/Phase1LandingPage";

export default function HomePage() {
  return <HomePageRouter phase1View={<Phase1LandingPage />} />;
}
