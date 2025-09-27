import React from 'react'
import home from "./Assets/house-banner.png"
export default function Home() {
  return (
    <div>
      <section class="overflow-hidden bg-gray-50 sm:grid sm:grid-cols-2 sm:items-center">
  <div class="p-8 md:p-12 lg:px-16 lg:py-24">
    <div class="mx-auto max-w-xl text-center ltr:sm:text-left rtl:sm:text-right">
 <h2 class="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 xl:text-5xl">
       <span class="text-purple-700">Rent</span> Your Dream <br></br>
       House With Us.
      </h2>

      <p class=" text-gray-500 md:mt-4 md:block">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et, egestas tempus tellus etiam
        sed. Quam a scelerisque amet ullamcorper eu enim et fermentum, augue. Aliquet amet volutpat
        quisque ut interdum tincidunt duis.
      </p>

  
    </div>
  </div>

  <img
    alt=""
    src={home}
   class="w-full h-auto md:w-2/3 lg:w-3/6  mx-auto  object-cover"
  />
</section>
    </div>
  )
}
