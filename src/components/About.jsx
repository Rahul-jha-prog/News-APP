import React from 'react'

const About = () => {
  return ( 
    <section className='bg-[#213C51] min-h-screen w-full p-8 md:p-20 flex flex-col items-center justify-center border-t-4 border-black text-white'>
      
      <div className='max-w-4xl w-full space-y-10'>
        
        {/* Header Section */}
        <div className='space-y-4 text-center'>
          <h1 className='text-4xl md:text-5xl font-extrabold tracking-wide text-white'>
            About Our News
          </h1>
          <div className='w-24 h-1 bg-[#FFD700] mx-auto rounded'></div>
        </div>

        {/* Main Text content */}
        <div className='space-y-6 text-lg md:text-xl text-gray-200 leading-relaxed bg-[#1A3042] p-8 md:p-10 rounded-xl shadow-lg border border-[#2A4B66]'>
          <p>
            Welcome to <strong>[News]</strong>, your trusted source for timely, accurate, and comprehensive news coverage. We are dedicated to delivering the stories that matter most, cutting through the noise to bring you the facts.
          </p>
          <p>
            In a fast-paced world, staying informed is more important than ever. Our dedicated team of writers and editors work around the clock to cover breaking news, global politics, technology, and local happenings with unbiased clarity.
          </p>
        </div>

        {/* Core Values / Features */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 pt-4'>
          
          <div className='bg-[#162938] p-6 rounded-lg border-l-4 border-[#FFD700]'>
            <h3 className='text-xl font-bold mb-2'>Accuracy First</h3>
            <p className='text-sm text-gray-400 leading-relaxed'>
              Every story undergoes rigorous fact-checking. We prioritize the truth above being the first to publish.
            </p>
          </div>

          <div className='bg-[#162938] p-6 rounded-lg border-l-4 border-[#FFD700]'>
            <h3 className='text-xl font-bold mb-2'>Unbiased Reporting</h3>
            <p className='text-sm text-gray-400 leading-relaxed'>
              We present the facts from multiple perspectives, empowering you to form your own educated opinions.
            </p>
          </div>

          <div className='bg-[#162938] p-6 rounded-lg border-l-4 border-[#FFD700]'>
            <h3 className='text-xl font-bold mb-2'>Real-Time Updates</h3>
            <p className='text-sm text-gray-400 leading-relaxed'>
              From live breaking news to in-depth analysis, we keep you updated exactly as the stories unfold.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About