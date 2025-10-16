import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppShell from "@components/AppShell";
import { ProtectedRoute } from "@components/ProtectedRoute";
import HomePage from "@pages/HomePage";
import CountryPage from "@pages/CountryPage";
import AccountPage from "@pages/AccountPage";
import LoginPage from "@pages/auth/LoginPage";
import SignupPage from "@pages/auth/SignupPage";
import PassportPage from "@pages/PassportPage";
import ContributePage from "@pages/ContributePage";
import ContributionsPage from "@pages/ContributionsPage";
import AboutPage from "@pages/AboutPage";
import ContactPage from "@pages/ContactPage";
import MapTest from "@pages/MapTest";

const App = () => (
  <BrowserRouter
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/test-map" element={<MapTest />} />
        <Route path="/country/:iso2" element={<CountryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <AccountPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passport"
          element={
            <ProtectedRoute>
              <PassportPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contribute"
          element={
            <ProtectedRoute>
              <ContributePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contributions"
          element={
            <ProtectedRoute>
              <ContributionsPage />
            </ProtectedRoute>
          }
        />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignupPage />} />
      </Routes>
    </AppShell>
  </BrowserRouter>
);

export default App;
