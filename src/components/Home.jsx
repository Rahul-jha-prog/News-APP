import React from 'react'
import { useEffect, useState } from 'react'
import Layout from "./Layout.jsx";
const Home = ({ category }) => {
  const [Data, setData] = useState([]);
  useEffect(() => {
    async function fetchData() {
      let url = ` https://newsapi.org/v2/everything?q=${category}&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`
      let data = await fetch(url);
      let parsedData = await data.json();
      if (parsedData.status === 'ok') {
        const topSixArticles = parsedData.articles.slice(0, 6);
         setData(topSixArticles);
      }
      else {
        window.alert('error fetching data');
      }
    }
    fetchData();
  }, [category])
  return (
    <>
      <div className='w-full min-h-screen bg-gray-100 flex items-center justify-center p-8'>

        {/* The Grid Container holding the 6 components */}
        {/*the 1 components */}
        <div className='flex items-center  flex-wrap justify-center gap-4'>
         {Data.map((article, index) => {
          return (
            <Layout 
              key={index} 
              title={article.title}
              description={article.description}
              imageUrl={article.urlToImage}
              newsUrl={article.url}
              author={article.author}
              date={article.publishedAt}
            />
          )
        })}
        </div>
      </div>
    </>
  )
}

export default Home
