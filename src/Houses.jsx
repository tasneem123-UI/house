import React from 'react'
import { housesData } from './Date'
export default function Houses() {
  return (






























































































    
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 2xl:mx-60">
      {housesData.map((house)=>
      <div class="bg-zinc-50">
      <a href="#" class="block rounded-lg p-4 shadow-xs shadow-indigo-100">
  <img 
  src={house.image}
  class="w-full h-auto md:w-2/3 lg:w-1/2 mx-auto object-fi"
  alt="صورة متجاوبة"
/>

  <div class="mt-2">
    <dl>
      <div>

   
   <button type="button" class="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">{house.type}</button>
<button type="button" class="text-white bg-gradient-to-br from-pink-500 to-orange-400 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-pink-200 dark:focus:ring-pink-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">{house.country}</button>

      </div>


      <div>
        <dt class="sr-only">Address</dt>

        <h1 class="font-medium  italic">{house. address}</h1>
      </div>
    </dl>

    <div class="mt-3 flex  flex-row justify-center          items-center gap-8 text-xs">
      <div class="sm:inline-flex sm:shrink-0 sm:items-center sm:gap-2">
        <svg
          class="size-4 text-indigo-700"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
          />
        </svg>

        <div class="mt-1.5 sm:mt-0">
        

          <p class="font-medium">{house.bathrooms}</p>
        </div>
      </div>

      <div class="sm:inline-flex sm:shrink-0 sm:items-center sm:gap-2">
        <svg
          class="size-4 text-indigo-700"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
          />
        </svg>

        <div class="mt-1.5 sm:mt-0">
           <p class="font-medium">{house.bathrooms}</p>
        </div>
      </div>

      <div class="sm:inline-flex sm:shrink-0 sm:items-center sm:gap-2">
        <svg
          class="size-4 text-indigo-700"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>

        <div class="mt-1.5 sm:mt-0">
          <p class="text-gray-500">4200 sq ft</p>

      
                 
        </div>
      </div>
      
    </div>
     <dd class="text-sm text-purple-700  font-bold mt-3 "> $ {house.price}</dd>
  </div>
</a>
</div>
    )}
    </div>
  )
}

