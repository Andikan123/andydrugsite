import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/Searchbar";
import CategorySection from "../components/CategoryCard";
import PopularDrugs from "../components/PopularDrugs";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="min-h-screen">

      <Navbar />

      <main>

        <Hero />

        <SearchBar />

        <CategorySection />

        <PopularDrugs />

      </main>

      <Footer />

    </div>
  );
}

export default Home;