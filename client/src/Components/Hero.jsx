import React from 'react';

const Hero = () => {
  return (
    <div className="bg-black text-white h-[344px] w-[892px] flex items-center rounded-sm overflow-hidden">
      {/* 1. Text Content Area (40%) */}
      <div className="w-[40%] flex flex-col gap-6 pl-12">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            {/* Placeholder for Apple Logo */}
            <span className="text-black text-xs font-bold"></span>
          </div>
          <span className="text-sm font-light">iPhone 14 Series</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl font-semibold leading-tight">
          Up to 10% <br /> off Voucher
        </h1>

        {/* Shop Now Link */}
        <div className="flex items-center gap-2 border-b border-white w-fit pb-1 cursor-pointer group">
          <span className="font-medium">Shop Now</span>
          <span className="text-2xl transition-transform group-hover:translate-x-2">
            →
          </span>
        </div>
      </div>

      {/* 2. Image Area (60%) */}
      <div className="w-[60%] h-full flex items-center justify-center p-8">
        <img
          src="https://via.placeholder.com/500x300/1a1a1a/ffffff?text=Product+Image"
          alt="Product Promotion"
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
};

export default Hero;
