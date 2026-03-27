import React from 'react'
import { useEffect, useState } from 'react'
import Layout from "./Layout.jsx";

const Home = ({ category }) => {
  const [Data, setData] = useState([]);

  /*useEffect(() => {
    async function fetchData() {
      const apiKey = import.meta.env.VITE_NEWS_API_KEY;
      
      //const url = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&max=6&apikey=${apiKey}`
      
      try {
        const response = await fetch(url);
        const parsedData = await response.json();
        if (parsedData.articles) {
          setData(parsedData.articles);
        } else {
          console.error("GNews Error:", parsedData.errors || "Unknown error");
          window.alert('Error fetching data. Check your API key limit.');
        }
      } catch (error) {
        console.error("Fetch Error:", error);
        window.alert('Network error fetching data.');
      }
    }
    fetchData();
  }, [category])*/
  return (
    <>
      <div className='w-full min-h-screen bg-gray-100 flex items-center justify-center p-8'>
        <div className='flex items-center flex-wrap justify-center gap-4'>
          {Data.map((article, index) => (
            <Layout 
              key={index} 
              title={article.title}
              description={article.description}
              imageUrl={article.image} 
              newsUrl={article.url}
              author={article.source.name}
              date={article.publishedAt}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default Home