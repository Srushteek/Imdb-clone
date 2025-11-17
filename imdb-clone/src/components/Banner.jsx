import React from "react";

function Banner() {
  return (
    <div
      className="h-[50vh] md:h-[70vh] bg-cover bg-center flex items-end "
      style={{
        backgroundImage:
          "url('https://static3.srcdn.com/wordpress/wp-content/uploads/2019/06/Avengers-logo.jpg')",
      }}
    >
      <div className="bg-black bg-opacity-50 text-center w-full p-4 text-white">
        Avengers Endgame
      </div>
    </div>
  );
}

export default Banner;
