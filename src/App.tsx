import NavigationHeroAndTrusted from "./sections/navigation-hero-and-trusted/App.jsx";
import "./sections/navigation-hero-and-trusted/style.css";
import MachineDataScale from "./sections/machine-data-scale/App.jsx";
import "./sections/machine-data-scale/style.css";
import MachineDataPrimitives from "./sections/machine-data-primitives/App.jsx";
import "./sections/machine-data-primitives/style.css";
import CustomerStories from "./sections/customer-stories/App.jsx";
import "./sections/customer-stories/style.css";
import OurPartners from "./sections/our-partners/App.jsx";
import "./sections/our-partners/style.css";
import StartBuildingOrMigrate from "./sections/start-building-or-migrate/App.jsx";
import "./sections/start-building-or-migrate/style.css";
import Footer from "./sections/footer/App.jsx";
import "./sections/footer/style.css";

export default function App() {
  return (
    <>
      <div className="navigation-hero-and-trusted-root">
        <NavigationHeroAndTrusted />
      </div>
      <div className="machine-data-scale-root">
        <MachineDataScale />
      </div>
      <div className="machine-data-primitives-root">
        <MachineDataPrimitives />
      </div>
      <div className="customer-stories-root">
        <CustomerStories />
      </div>
      <div className="our-partners-root">
        <OurPartners />
      </div>
      <div className="start-building-or-migrate-root">
        <StartBuildingOrMigrate />
      </div>
      <div className="footer-root">
        <Footer />
      </div>
    </>
  );
}
