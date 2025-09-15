import React from 'react'

function AboutPage() {
  return (
    <section >
      <h1 className='flex flex-wrap gap-2 sm:gap-x-6 items-center justify-center text-4xl font-bold leading-none tracking-wide sm:text-6xl'>
        we Love
        <span className='bg-primary py-2 px-4 rounded-lg tracking-widest text-white'>
          Store
        </span>
      </h1>
      <p className='mt-6 text-lg tracking-wide leading-8 max-w-2xl mx-auto text-muted-foreground'>
        Welcome to our store! We are passionate about providing you with the best products and an exceptional shopping experience. Our mission is to offer a wide range of high-quality items at competitive prices, ensuring that you find exactly what you need. We believe in customer satisfaction and strive to exceed your expectations with every purchase. Thank you for choosing us as your trusted shopping destination!
      </p>
    </section>
  )
}

export default AboutPage