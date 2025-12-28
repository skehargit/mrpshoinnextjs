"use client";

import Image from "next/image";

const IMAGES = {
  c1: "/how-it-works-step-1.png",
  c2: "/how-it-works-step-2.png",
  c3: "/how-it-works-step-3.png",
} as const;

const HowItWorks = () => {
  return (
    <div className="bg-[#fbebcd]  py-8" id="how-it-works">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* 1st */}
        <div className="text-center pt-8 pb-10">
          <h2 className=" text-2xl font-bold">HOW IT WORKS</h2>
          <p className="text-[#986500] text-2xl font-bold mt-3">
            Installing and going live can be done in <br /> minutes
          </p>
        </div>
        {/* cards */}
        <div className="lg:grid grid-cols-3 gap-8">
          {/* 1st */}
          <div className="h-[370px] px-8 py-8 shadow-xl bg-white">
            <figure className="h-24 w-24 mx-auto">
              <Image
                className="h-full w-full"
                src={IMAGES.c1}
                alt=""
                width={96}
                height={96}
              />
            </figure>
            <p className="font-bold text-center my-4">
              Retailer gives Cashback to Customer
            </p>
            <p className="text-gray-400 mb-3">
              Every retailer can decide how much cashback they want to give
              their customers, this cashback will only be used at
              their store only
            </p>
          </div>
          {/* 2nd */}
          <div className="h-[370px] px-8 py-8 shadow-xl bg-white mt-8 lg:mt-0">
            <figure className=" mx-auto ">
              <Image
                className="h-full w-full"
                src={IMAGES.c2}
                alt=""
                width={96}
                height={96}
              />
            </figure>
            <p className="font-bold text-center my-4">
              We create Wallet and notify the Customer
            </p>
            <p className="text-gray-400 mb-3">
              Cashback will be stored in a e-wallet and customer will be sent
              periodic notification to visit the store to use this cashback
            </p>
          </div>
          {/* 3rd */}
          <div className="h-[370px] px-8 py-8 shadow-xl bg-white mt-8 lg:mt-0">
            <figure className="h-24 w-20 mx-auto">
              <Image
                className="h-full w-full"
                src={IMAGES.c3}
                alt=""
                width={80}
                height={96}
              />
            </figure>
            <p className="font-bold text-center my-4">
              Customer keeps coming back to redeem
            </p>
            <p className="text-gray-400 mb-3">
              Whenever the customer will plan to purchase they will try to
              redeem previous points and will come back to your store
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
