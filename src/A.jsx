import React, { useState } from 'react';
import { housesData } from './Date';

export default function PropertyFilter() {
  // State for filters
  const [selectedType, setSelectedType] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedPriceRange, setSelectedPriceRange] = useState("");

  
  const types = [...new Set(housesData.map(house => house.type))];
  const countries = [...new Set(housesData.map(house => house.country))];
  // Filter houses based on selected filters

const filteredHouses=housesData.filter(house=>{
  const matchesType=selectedType?house.type===selectedType:true;
   const matchesCountry=selectedCountry?house.country===selectedCountry:true;
  const matchesPrice = selectedPriceRange ? checkPriceRange(house.price, selectedPriceRange) : true;
   return matchesType&& matchesCountry&&matchesPrice


})


// نعم ، true تسمح بظهور كل البيانات لأنها لا تستبعد شيئًا.
// لا يوجد فلتر بالسعر.
// إذًا نعتبر أن كل البيوت مقبولة .
// جميع البيوت الثلاثة ستُعرض.
  // Helper function to check price range
  function checkPriceRange(price, range) {
    const ranges = {
      "100000-130000": [100000, 130000],
      "130000-160000": [130000, 160000],
      "160000-190000": [160000, 190000],
      "190000-220000": [190000, 220000],
      "20000-30000": [20000, 30000],
      "30000-40000": [30000, 40000]
    };
    
    if (ranges[range]) {
      const [min, max] = ranges[range];
      return price >= min && price <= max;
    }
    return true;
  }


  return (
    <div className="p-4 max-w-7xl mx-auto">
      {/* Filter Controls */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 my-11 bg-white p-6 rounded-xl shadow-md">
        {/* Property Type Dropdown */}
        <div className="max-w-sm w-full">
          <label htmlFor="type" className="block mb-2 text-sm font-medium text-gray-900">
            Property Type
          </label>
          <select 
            id="type"
            name="type"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            value={selectedType}
       onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">All Types</option>
            {types.map((type, index) => (
              <option key={`type-${index}`} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Country Dropdown */}
        <div className="max-w-sm w-full">
          <label htmlFor="country" className="block mb-2 text-sm font-medium text-gray-900">
            Country
          </label>
          <select 
            id="country"
            name="country"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
          >
            <option value="">All Countries</option>
            {countries.map((country, index) => (
              <option key={`country-${index}`} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range Dropdown */}
        <div className="max-w-sm w-full">
          <label htmlFor="priceRange" className="block mb-2 text-sm font-medium text-gray-900">
            Price Range
          </label>
          <select 
            id="priceRange"
            name="priceRange"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            value={selectedPriceRange}
           onChange={(e) => setSelectedPriceRange(e.target.value)}
          >
               <option value="">All Prices</option>
            <option value="100000-130000">100,000 - 130,000</option>
            <option value="130000-160000">130,000 - 160,000</option>
            <option value="160000-190000">160,000 - 190,000</option>
            <option value="190000-220000">190,000 - 220,000</option>
            <option value="20000-30000">20,000 - 30,000</option>
            <option value="30000-40000">30,000 - 40,000</option>
          </select>
        </div>
      </div>

      {/* Display Filtered Results */}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 2xl:mx-8">
         {filteredHouses.map((house)=>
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
   
           <h1 class="font-medium  italic">{house.address}</h1>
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
    </div>
  );
}