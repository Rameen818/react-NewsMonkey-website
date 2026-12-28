import React, { useState, useEffect } from "react";
import Newsitems from "./Newsitems";
import PropTypes from "prop-types"; // PropTypes import kiya hai
import InfiniteScroll from "react-infinite-scroll-component"; // 1. NAYA ADD KIYA: Infinite scroll ka package import kiya

export default function News(props) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const pageSize = 6; // Ek page par 6 cards (2x3 grid)

  // 2. NAYA ADD KIYA: Category ka pehla letter capital karne ke liye
  const capitalize = (word) =>
    word ? word.charAt(0).toUpperCase() + word.slice(1) : "";

  // 3. UPDATE KIYA: Ye sirf shuru mein ya category badalne par chalega
  useEffect(() => {
    window.scrollTo(0, 0); // <-- YE LINE ADD KAREIN (Page ko wapas upar bhejne ke liye)
    // Browser tab ka title change karne ke liye
    document.title = `${capitalize(props.type)} - NewsMonkey`;

    // Category badalne par page wapas 1 karne ke liye
    setPage(1);

    // Ek asaan async function banaya hai or async ko useEffect ke andar directly nahi use karte is liye function banaya hai fetchnews wla bnya.....
    const fetchNews = async () => {
      props.setProgress(10); // <-- 1. Line shuru hui

      setLoading(true);
      const url = `/.netlify/functions/news?country=${props.country}&category=${props.type}&page=1&pageSize=${pageSize}`;

      try {
        // 1. Internet se data mangwane ki koshish karein
        const response = await fetch(url);
        props.setProgress(50); // <-- 2. Response aa gaya
        const data = await response.json();
        props.setProgress(70); // <-- 3. Data convert ho gaya

        const newsList = data.articles || [];
        setArticles(newsList);
        // Agar 6 cards aaye hain toh iska matlab neeche aur news mojood hain
        setHasMore(newsList.length === pageSize);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
        props.setProgress(100);
      }
    };

    fetchNews(); // Function ko chalayein
  }, [props.type]); // Jab bhi 'page' badlega, yeh dobara chalega (updatinh phase.....)

  // 4. NAYA ADD KIYA: Neeche scroll karne par agli news laane ke liye
  const fetchMoreData = async () => {
    const nextPage = page + 1;
    setPage(nextPage);

    const url = `/.netlify/functions/news?country=${props.country}&category=${props.type}&page=${nextPage}&pageSize=${pageSize}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      const newsList = data.articles || [];

      setArticles((prevArticles) => prevArticles.concat(newsList));
      setHasMore(newsList.length === pageSize);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="container mx-auto px-4 my-6">
      <h2 className="my-8 text-3xl font-bold text-center">
        NewsMonkey - {capitalize(props.type)} News
      </h2>

      {/* 1. Loading Spinner (DaisyUI) */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="flex flex-col gap-4 w-full p-4 border border-base-300 rounded-box shadow-sm"
            >
              <div className="skeleton h-48 w-full"></div>
              <div className="skeleton h-6 w-3/4"></div>
              <div className="skeleton h-4 w-full"></div>
              <div className="skeleton h-4 w-5/6"></div>
              <div className="flex justify-end mt-2">
                <div className="skeleton h-10 w-24"></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. News Grid (Jab loading khatam ho jaye) */}
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={hasMore}
        loader={
          <div className="text-center my-8">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        }
      >
        <div className="container mx-auto px-4 my-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((element, index) => {
              return (
                <Newsitems
                  key={`${element.url}-${index}`}
                  title={element.title ? element.title : ""}
                  description={element.description ? element.description : ""}
                  imageUrl={element.image ? element.image : ""}
                  newsUrl={element.url}
                  source={element.source?.name || "News"}
                  publishedAt={element.publishedAt || ""}
                />
              );
            })}
          </div>
        </div>
      </InfiniteScroll>
    </div>
  );
}

News.propTypes = {
  country: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
};


