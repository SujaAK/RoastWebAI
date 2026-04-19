import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
 
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WebsiteHeader from './components/WebsiteHeader';
import SiteOverview from './components/SiteOverview';
import ScreenshotDisplay from './components/ScreenshotDisplay';
import CategoryReview from './components/CategoryReview';
import SuggestionsList from './components/SuggestionsList';
import OverallScore from './components/OverallScore';
import NewsLetter from './components/NewsLetter';
 
const Result = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
 
  const { roast, website } = state || {};
 
  if (!roast || !website) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4"
        style={{
          background: "linear-gradient(160deg, #0a0a0f 0%, #0f0a1a 100%)",
          fontFamily: "'Syne', sans-serif",
        }}
      >
        <div className="text-6xl mb-6">🔥</div>
        <p className="text-xl text-gray-400 font-semibold mb-8">No roast data found.</p>
        <button
          className="px-8 py-3 rounded-xl text-white font-bold transition-all duration-200"
          style={{ background: "linear-gradient(135deg, #ff4500, #c2410c)", boxShadow: "0 0 20px rgba(255,69,0,0.3)" }}
          onClick={() => navigate('/')}
        >
          ← Go Back
        </button>
      </div>
    );
  }
 
  const { siteOverview, categories, suggestions, overallScore, finalComment } = roast;
 
  return (
    <div
      style={{
        background: "linear-gradient(160deg, #0a0a0f 0%, #0c0a14 50%, #0f0a0a 100%)",
        fontFamily: "'Syne', sans-serif",
        minHeight: "100vh",
      }}
    >
      <Navbar />
 
      <main className="px-4 sm:px-6 md:px-12 lg:px-24 py-16">
        {/* Website header */}
        <WebsiteHeader website={website} />
 
        {/* Overview + screenshot */}
        <section className="mt-12 space-y-8 max-w-5xl mx-auto">
          <SiteOverview description={siteOverview} />
          <ScreenshotDisplay url={website} />
        </section>
 
        {/* Category divider */}
        <div className="max-w-5xl mx-auto mt-20 mb-10 flex items-center gap-4">
          <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
          <span className="text-gray-500 text-sm font-bold tracking-widest uppercase">Category Breakdown</span>
          <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
        </div>
 
        {/* Categories */}
        <section className="space-y-6 max-w-5xl mx-auto">
          {Object.entries(categories).map(([key, value]) => (
            <CategoryReview key={key} type={key.toUpperCase()} data={value} />
          ))}
        </section>
 
        {/* Newsletter */}
        <section className="mt-20 max-w-3xl mx-auto">
          <NewsLetter />
        </section>
 
        {/* Suggestions + Overall Score */}
        <section className="mt-12 space-y-8 max-w-5xl mx-auto">
          <SuggestionsList suggestions={suggestions} />
          <OverallScore score={overallScore} comment={finalComment} />
        </section>
      </main>
 
      <Footer />
    </div>
  );
};
 
export default Result;