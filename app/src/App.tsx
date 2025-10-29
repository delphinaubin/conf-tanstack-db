import { useState } from "react";
import { TanstackQueryTodoList } from "./tanstack-query/TanstackQueryTodoList.tsx";
import { ElectricTodoList } from "./electric/ElectricTodoList.tsx";

function App() {
  const [currentTab, setCurrentTab] = useState<"tanstack-query" | "electric">(
    "tanstack-query",
  );

  return (
    <>
      <header style={{ paddingBlock: "2rem" }}>
        <nav style={{ display: "flex", flexDirection: "row" }}>
          <li style={{ marginInlineEnd: "1rem", listStyle: "none" }}>
            <a href="#" onClick={() => setCurrentTab("tanstack-query")}>
              Tanstack query
            </a>
          </li>
          <li style={{ marginInlineEnd: "1rem", listStyle: "none" }}>
            <a href="#" onClick={() => setCurrentTab("electric")}>
              Electric
            </a>
          </li>
        </nav>
      </header>
      <section>
        {currentTab === "tanstack-query" ? (
          <TanstackQueryTodoList />
        ) : (
          <ElectricTodoList />
        )}
      </section>
    </>
  );
}

export default App;
