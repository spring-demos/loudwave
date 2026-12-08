import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { ToastProvider } from "../design-system/molecules/index.ts";
import { AnalyticsScreen, InboxScreen, InsightsScreen, LibraryScreen, Modals, StudioScreen, TrackScreen } from "../prototype/screens.tsx";
import { ProtoProvider } from "../prototype/state.tsx";
import { Shell, routeName } from "../prototype/Shell.tsx";

function Frame() {
  const { pathname } = useLocation();
  const route = routeName(pathname);
  return (
    <ToastProvider>
      <ProtoProvider routeName={route.name}>
        <Shell>
          {route.name === "analytics" ? <AnalyticsScreen /> : null}
          {route.name === "insights" ? <InsightsScreen /> : null}
          {route.name === "studio" ? <StudioScreen /> : null}
          {route.name === "library" ? <LibraryScreen /> : null}
          {route.name === "inbox" ? <InboxScreen /> : null}
          {route.name === "track" ? <TrackScreen /> : null}
          <Modals />
        </Shell>
      </ProtoProvider>
    </ToastProvider>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Frame />} />
      </Routes>
    </BrowserRouter>
  );
}
