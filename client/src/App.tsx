import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import Products from "./pages/Products";
import ProductPanels from "./pages/ProductPanels";
import ProductBatteries from "./pages/ProductBatteries";
import ProductWind from "./pages/ProductWind";
import ProductPackages from "./pages/ProductPackages";
import ProcessPage from "./pages/ProcessPage";
import Film from "./pages/Film";
import Certifications from "./pages/Certifications";
import LeedPoints from "./pages/LeedPoints";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import Quote from "./pages/Quote";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />

      <Route path="/services" component={Services} />
      <Route path="/services/:slug" component={ServiceDetailPage} />

      <Route path="/products" component={Products} />
      <Route path="/products/solar-panels" component={ProductPanels} />
      <Route path="/products/battery-units" component={ProductBatteries} />
      <Route path="/products/wind" component={ProductWind} />
      <Route path="/products/packages" component={ProductPackages} />

      <Route path="/process" component={ProcessPage} />
      <Route path="/film" component={Film} />
      <Route path="/certifications" component={Certifications} />
      <Route path="/leed-points" component={LeedPoints} />
      <Route path="/faq" component={Faq} />
      <Route path="/contact" component={Contact} />
      <Route path="/quote" component={Quote} />

      <Route path="/privacy">
        <Legal kind="privacy" />
      </Route>
      <Route path="/terms">
        <Legal kind="terms" />
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Router />
    </ErrorBoundary>
  );
}
