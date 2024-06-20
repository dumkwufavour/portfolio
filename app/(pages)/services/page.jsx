import React from "react";

const Services = () => {
  return (
    <>
      <div className="container justify-center items-center border border-warmOrange my-10 mx-10 rounded-md">
        <h1 className="text-warm flex justify-center items-center py-2 text-2xl tracking-widest animate-text font-bold">Services</h1>
        <div className="flex gap-10 my-10 justify-center items-center px-20 border border-warmOrange mx-10 rounded-md">
          <div className="flex-1 border border-warmDark my-5 rounded-lg">
            {/* Content for the first column */}
            <h1 className="text-warm px-32 py-5 animate-text">Front-end Development</h1>

          </div>
          <div className="flex-1 border border-warmDark justify-center items-center px-20">
            {/* Content for the second column */}
            <div className="flex border border-warmOrange my-5">
              <h1 className="text-warm">Hello second</h1>
            </div>

            <div className="flex border border-warmOrange my-5">
              <h1 className="text-warm"> hello grandchild</h1>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
