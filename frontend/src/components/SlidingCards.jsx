import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Users, UserCheck, UserX } from 'lucide-react';

const SlidingCards = ({ branchData }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoSliding, setIsAutoSliding] = useState(true);

  useEffect(() => {
    if (!isAutoSliding) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === branchData.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [branchData.length, isAutoSliding]);

  const nextSlide = () => {
    setIsAutoSliding(false);
    setCurrentIndex((prevIndex) => 
      prevIndex === branchData.length - 1 ? 0 : prevIndex + 1
    );
    setTimeout(() => setIsAutoSliding(true), 10000);
  };

  const prevSlide = () => {
    setIsAutoSliding(false);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? branchData.length - 1 : prevIndex - 1
    );
    setTimeout(() => setIsAutoSliding(true), 10000);
  };

  const goToSlide = (index) => {
    setIsAutoSliding(false);
    setCurrentIndex(index);
    setTimeout(() => setIsAutoSliding(true), 10000);
  };

  return (
    <div className="relative">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Branch Overview</h2>
      
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {branchData.map((branch) => (
            <div key={branch.id} className="w-full flex-shrink-0">
              <div className={`${branch.color} p-8 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white bg-opacity-10 rounded-full -ml-12 -mb-12"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-3xl font-bold">{branch.branch}</h3>
                    <div className="text-right">
                      <div className="text-sm opacity-90">Total Staff</div>
                      <div className="text-2xl font-bold">{branch.employees}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="flex justify-center mb-2">
                        <Users className="h-8 w-8" />
                      </div>
                      <div className="text-3xl font-bold">{branch.employees}</div>
                      <div className="text-sm opacity-90">Total Employees</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex justify-center mb-2">
                        <UserCheck className="h-8 w-8" />
                      </div>
                      <div className="text-3xl font-bold">{branch.active}</div>
                      <div className="text-sm opacity-90">Active Today</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex justify-center mb-2">
                        <UserX className="h-8 w-8" />
                      </div>
                      <div className="text-3xl font-bold">{branch.onLeave}</div>
                      <div className="text-sm opacity-90">On Leave</div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-white border-opacity-20">
                    <div className="flex justify-between items-center">
                      <span className="text-sm opacity-90">Attendance Rate</span>
                      <span className="text-xl font-bold">
                        {((branch.active / branch.employees) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
        
        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {branchData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex 
                  ? 'bg-white' 
                  : 'bg-white bg-opacity-50 hover:bg-opacity-75'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SlidingCards;