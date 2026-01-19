import React from "react";

export const Main = () => {
  return (
    <div className="bg-black text-white ">
      <div className=" flex justify-between items-center ">
        <h1 className="text-5xl font-bold text-start pl-20 leading-14">
          Make Your First Order and <br /> Get 50% off
        </h1>
        <img
          className="h-96"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoYWUM5Lpw8wwHe5aK6e9R4o1OOwI4XRsPLg&s"
          alt=""
        />
      </div>
    </div>
  );
};
