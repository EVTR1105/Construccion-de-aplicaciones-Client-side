import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { TvShowsList } from "./COMPONENTS/TvShowsList";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TvShowsList />
  </StrictMode>
);
