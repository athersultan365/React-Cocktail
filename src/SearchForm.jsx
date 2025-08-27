import React, { useContext, useEffect, useRef } from "react";
import { AppContext } from "./Context";

export default function SearchForm() {
  const { setsearchTerm } = useContext(AppContext);

  const searchValue = useRef("");

  useEffect(() => {
    searchValue.current.focus();
  }, []);

  const searchCocktail = () => {
    setsearchTerm(searchValue.current.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="w-[40%] 
    sm:w-[60%]
     m-auto mt-10 bg-blue-300 p-6 rounded-lg shadow-lg">
      <form onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold text-center mb-4 text-gray-700">
          Search Your Favorite Cocktail
        </h2>
        <input
          type="text"
          className="w-full h-12 p-4 text-lg border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500"
          placeholder="Enter cocktail name..."
          ref={searchValue}
          onChange={searchCocktail}
        />
      </form>
    </div>
  );
}
