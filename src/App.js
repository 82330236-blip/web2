import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Tips from "./pages/Tips";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import StudentPerformance from "./pages/StudentPerformance";
import PerformanceResults from "./pages/PerformanceResults";

function App() {
  const [page, setPage] = useState("home");
  const [resultsData, setResultsData] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case "about":
        return <About />;

      case "courses":
        return <Courses />;

      case "tips":
        return <Tips />;

      case "contact":
        return <Contact />;

      case "dashboard":
        return <Dashboard />;

      case "performance":
        return (
          <StudentPerformance
            setPage={setPage}
            setResultsData={setResultsData}
          />
        );

      case "performanceResults":
        return (
          <PerformanceResults
            result={resultsData?.result}
            form={resultsData?.form}
          />
        );

      case "home":
      default:
        return (
          <Home
            onOpenDashboard={() => setPage("dashboard")}
            onExploreCourses={() => setPage("courses")}
          />
        );
    }
  };

  return (
    <div className="app-root">
      <Navbar currentPage={page} setPage={setPage} />
      <main className="app-main">
        <div key={page} className="page-shell">
          {renderPage()}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;