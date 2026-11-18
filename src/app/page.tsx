import HomePageRouter from "@/views/HomePageRouter";
import Phase1LandingPage from "@/views/Phase1LandingPage";

export default function HomePage() {
  return <HomePageRouter phase1View={<Phase1LandingPage />} />;
}
