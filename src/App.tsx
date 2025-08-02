import { useState } from "react";
import "./App.css";

function App() {
  const [array, setArray] = useState([1, 20, 30, 40, 54, 60, 80, 75, 95, 100]);
  const [number, setNumber] = useState<number>();
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [startIndex, setStartIndex] = useState<number>(-1);
  const [endIndex, setEndIndex] = useState<number>(-1);
  const [isFound, setIsFound] = useState<boolean>(false);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchComplete, setSearchComplete] = useState<boolean>(false);

  let iterations = 0;

  // Function to generate a new sorted array
  function generateNewArray() {
    const arrayLength = Math.floor(Math.random() * 5) + 8; // 8-12 elements
    const newArray = [];

    for (let i = 0; i < arrayLength; i++) {
      newArray.push(Math.floor(Math.random() * 100) + 1); // 1-100
    }

    // Sort the array for binary search
    newArray.sort((a, b) => a - b);

    setArray(newArray);

    // Reset all states
    setCurrentIndex(-1);
    setStartIndex(-1);
    setEndIndex(-1);
    setIsFound(false);
    setIsSearching(false);
    setSearchComplete(false);
    setNumber(undefined);
  }

  async function binarySearch() {
    let start = 0;
    let end = array.length - 1;
    let mid = 0;

    setStartIndex(0);
    setEndIndex(end);
    setCurrentIndex(-1);
    setIsFound(false);
    setIsSearching(true);
    setSearchComplete(false);

    if (number) {
      iterations++;
      while (start <= end) {
        mid = Math.floor((start + end) / 2);

        // Animate to current mid element
        await new Promise((resolve) => setTimeout(resolve, 800));
        setCurrentIndex(mid);
        await new Promise((resolve) => setTimeout(resolve, 1200));

        if (array[mid] === number) {
          setIsFound(true);
          setIsSearching(false);
          setSearchComplete(true);
          return;
        } else if (array[mid] > number) {
          end = mid - 1;
          setEndIndex(end);
        } else {
          start = mid + 1;
          setStartIndex(start);
        }

        // Small delay before next iteration
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
    }
    setIsSearching(false);
    setSearchComplete(true);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          🔍 Binary Search Visualization
        </h1>
        <p className="text-lg text-gray-600">
          Watch how binary search efficiently finds elements in sorted arrays
        </p>
      </div>

      {/* Controls Section */}
      <div className="flex justify-center items-center gap-6 p-8 mx-10 mb-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
        <button
          className="px-8 py-4 rounded-2xl font-bold shadow-lg transition-all duration-300 transform bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 hover:scale-105 hover:shadow-xl active:scale-95 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed"
          onClick={generateNewArray}
          disabled={isSearching}
        >
          🎲 Generate New Array
        </button>
        <div className="bg-purple-100 px-4 py-2 rounded-xl">
          <span className="text-sm font-semibold text-purple-700">
            Array Length: {array.length}
          </span>
        </div>
      </div>

      {/* Original Array Display */}
      <div className="mx-10 mb-6">
        <h2 className="text-xl font-bold text-gray-700 mb-4 text-center">
          📊 Original Sorted Array
        </h2>
        <div className="flex justify-center items-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
          <div className="flex gap-3 flex-wrap justify-center">
            {array.map((value, index) => (
              <div
                className="relative border-2 border-amber-300 rounded-xl bg-gradient-to-br from-amber-50 to-orange-100 shadow-md transform transition-all duration-300 hover:scale-110 hover:shadow-lg"
                key={index}
              >
                <div className="p-4 font-bold text-amber-800 text-lg">
                  {value}
                </div>
                <div className="absolute -top-2 -left-2 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {index}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animated Search Visualization */}
      <div className="mx-10 mb-6">
        <h2 className="text-xl font-bold text-gray-700 mb-4 text-center">
          🎯 Binary Search in Action
        </h2>
        <div className="flex justify-center items-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
          <div className="flex gap-3 flex-wrap justify-center">
            {array.map((value, index) => (
              <div
                className={`relative border-3 rounded-xl shadow-lg transform transition-all duration-700 ease-in-out ${
                  index === currentIndex && isSearching
                    ? "border-green-500 scale-125 rotate-3 shadow-2xl animate-pulse"
                    : index === currentIndex && isFound
                    ? "border-green-500 scale-125 shadow-2xl"
                    : index >= startIndex &&
                      index <= endIndex &&
                      !searchComplete
                    ? "border-blue-500 scale-105 shadow-md"
                    : "border-gray-300 scale-90 opacity-60"
                }`}
                key={index}
              >
                <div
                  className={`p-4 font-bold text-lg transition-all duration-700 ease-in-out ${
                    index === currentIndex && isFound
                      ? "bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-lg animate-bounce"
                      : index === currentIndex && isSearching
                      ? "bg-gradient-to-br from-yellow-300 to-orange-400 text-gray-800 shadow-md"
                      : index >= startIndex &&
                        index <= endIndex &&
                        !searchComplete
                      ? "bg-gradient-to-br from-blue-200 to-indigo-300 text-blue-900"
                      : "bg-gradient-to-br from-gray-200 to-gray-300 text-gray-500"
                  }`}
                >
                  {value}
                </div>
                <div className="absolute -top-2 -left-2 w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {index}
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced Search Status */}
          <div className="ml-8 p-6 rounded-2xl bg-white shadow-lg border-l-4 border-blue-500">
            <div
              className={`text-xl font-bold transition-all duration-500 flex items-center gap-2 ${
                isFound
                  ? "text-green-600"
                  : searchComplete && !isFound
                  ? "text-red-600"
                  : isSearching
                  ? "text-blue-600"
                  : "text-gray-600"
              }`}
            >
              {isFound ? (
                <>
                  ✅ <span className="animate-pulse">Found!</span>
                </>
              ) : searchComplete && !isFound ? (
                <>
                  ❌ <span className="animate-pulse">Not Found!</span>
                </>
              ) : isSearching ? (
                <>
                  🔄 <span className="animate-spin inline-block">⟳</span>{" "}
                  Searching...
                </>
              ) : (
                <>⚡ Ready to Search</>
              )}
            </div>
            {(isFound || (searchComplete && !isFound)) && (
              <div className="mt-2 text-sm text-gray-600">
                Target:{" "}
                <span className="font-bold text-purple-600">{number}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Input Section */}
      <div className="mx-10 mb-10">
        <div className="flex flex-col justify-center p-8 items-center gap-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
          <div className="flex gap-6 items-center flex-wrap justify-center">
            <label className="text-xl font-bold text-gray-700 flex items-center gap-2">
              🎯 Target Number:
            </label>
            <input
              onChange={(e) => setNumber(Number(e.target.value))}
              type="number"
              value={number || ""}
              className="border-2 border-blue-300 p-4 rounded-xl shadow-md focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all duration-300 text-lg font-semibold w-40"
              placeholder="Enter number"
              disabled={isSearching}
            />
          </div>
          <button
            className={`px-10 py-4 rounded-2xl font-bold shadow-lg transition-all duration-300 transform text-lg ${
              isSearching
                ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                : "bg-gradient-to-r from-green-500 to-teal-500 text-white hover:from-green-600 hover:to-teal-600 hover:scale-105 hover:shadow-xl active:scale-95"
            }`}
            onClick={binarySearch}
            disabled={isSearching || !number}
          >
            {isSearching ? (
              <>
                🔄 <span className="animate-spin inline-block">⟳</span>{" "}
                Searching...
              </>
            ) : (
              <>🚀 Start Binary Search</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
