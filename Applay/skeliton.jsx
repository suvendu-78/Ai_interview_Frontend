import React from "react";

const Skeleton = () => {
  return (
    <div className="min-h-screen bg-white animate-pulse">
      {/* Hero Skeleton */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="h-8 w-48 bg-gray-200 rounded-full" />

            <div className="space-y-3">
              <div className="h-12 w-full bg-gray-200 rounded-lg" />
              <div className="h-12 w-4/5 bg-gray-200 rounded-lg" />
              <div className="h-12 w-2/3 bg-gray-200 rounded-lg" />
            </div>

            <div className="space-y-2">
              <div className="h-4 w-full bg-gray-200 rounded" />
              <div className="h-4 w-4/5 bg-gray-200 rounded" />
            </div>

            <div className="flex gap-4 pt-3">
              <div className="h-12 w-40 bg-gray-200 rounded-full" />
              <div className="h-12 w-32 bg-gray-200 rounded-full" />
            </div>
          </div>

          {/* Right Image */}
          <div className="h-72 md:h-96 bg-gray-200 rounded-2xl" />
        </div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="border border-gray-200 rounded-2xl p-7 space-y-4"
            >
              <div className="h-10 w-10 bg-gray-200 rounded-lg" />
              <div className="h-5 w-3/4 bg-gray-200 rounded" />
              <div className="h-4 w-full bg-gray-200 rounded" />
              <div className="h-4 w-2/3 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="flex flex-col items-center gap-4 mb-14">
          <div className="h-10 w-64 bg-gray-200 rounded-lg" />
          <div className="h-4 w-48 bg-gray-200 rounded" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex flex-col items-center gap-4">
              <div className="h-20 w-20 bg-gray-200 rounded-full" />
              <div className="h-6 w-40 bg-gray-200 rounded" />
              <div className="h-4 w-52 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Skeleton;
