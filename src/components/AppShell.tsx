import { ReactNode } from "react";
import GlobalNav from "./GlobalNav";
import "./AppShell.css";

type AppShellProps = {
  children: ReactNode;
};

const AppShell = ({ children }: AppShellProps) => {
  return (
    <div className="app-shell">
      <GlobalNav />
      <main className="app-shell__main">{children}</main>
      <footer className="app-shell__footer">
        <small>&copy; {new Date().getFullYear()} Dishcovery Collective</small>
      </footer>
    </div>
  );
};

export default AppShell;
