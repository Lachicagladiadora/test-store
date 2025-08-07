import { useState } from "react";
import { Header } from "./atomic/organisms/Header";
import type { Page } from "./types";
import { Footer } from "./atomic/organisms/Footer";

function App() {
  const [query, setQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<Page>({
    name: "books",
  });

  return (
    <div className="w-full h-full min-h-dvh bg-zinc-50 flex flex-col">
      <Header
        updateQuery={setQuery}
        currentPage={currentPage}
        updatePage={setCurrentPage}
      />
      {/* <Products /> */}
      <div className="flex-1"></div>
      <Footer />
    </div>
  );
}

export default App;
