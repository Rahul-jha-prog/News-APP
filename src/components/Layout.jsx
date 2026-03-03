import React from 'react'
//accepting props through object destructuring
const Layout = ({ title, description, imageUrl, newsUrl, author, date }) => {
  return (
    <div className='bg-white p-3 rounded-lg shadow-md flex flex-col'>
      <img
        src={imageUrl || `https://via.placeholder.com/300x150?text=No+Image`}
        alt='News Cover'
        className='w-full aspect-video object-cover rounded'
      />
      <p className='text-gray-700 mt-4 mb-4 text-sm'>
        {description}
      </p>
      <button className='mt-auto bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 hover:cursor-pointer'
        onClick={() => window.open(newsUrl, '_blank')}>
        Read More
      </button>
    </div>
  )
}
export default Layout
