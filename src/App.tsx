import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppShell from "@components/AppShell";
import HomePage from "@pages/HomePage";
import CountryPage from "@pages/CountryPage";
import AccountPage from "@pages/AccountPage";
import LoginPage from "@pages/auth/LoginPage";
import SignupPage from "@pages/auth/SignupPage";
import PassportPage from "@pages/PassportPage";
import AboutPage from "@pages/AboutPage";
import ContactPage from "@pages/ContactPage";

const App = () => (
  <BrowserRouter
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/country/:iso2" element={<CountryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/passport" element={<PassportPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignupPage />} />
      </Routes>
    </AppShell>
  </BrowserRouter>
);

export default App;
