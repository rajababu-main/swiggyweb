import React, { useState } from "react";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

function Category() {
  const [category, setCategory] = useState([
    {
      name: "pg",
      images: "/food/f1.jpg",
    },
    {
      name: "pg1",
      images: "/food/f1.jpg",
    },
    {
      name: "pg2",
      images: "/food/f1.jpg",
    },
    {
      name: "p3",
      images: "/food/f1.jpg",
    },
    {
      name: "p4",
      images: "/food/f1.jpg",
    },
    {
      name: "p5",
      images: "/food/f1.jpg",
    },
    {
      name: "p6",
      images: "/food/f1.jpg",
    },
    {
      name: "p7",
      images: "/food/f1.jpg",
    },
    {
      name: "p8",
      images: "/food/f1.jpg",
    },
    {
      name: "p9",
      images: "/food/f1.jpg",
    },
    {
      name: "pg10",
      images: "/food/f1.jpg",
    },
    {
      name: "pg11",
      images: "/food/f1.jpg",
    },
    {
      name: "p3",
      images: "/food/f1.jpg",
    },
    {
      name: "p4",
      images: "/food/f1.jpg",
    },
    {
      name: "p5",
      images: "/food/f1.jpg",
    },
    {
      name: "p6",
      images: "/food/f1.jpg",
    },
    {
      name: "p7",
      images: "/food/f1.jpg",
    },
    {
      name: "p8",
      images: "/food/f1.jpg",
    },
    {
      name: "p9",
      images: "/food/f1.jpg",
    },
    {
      name: "pg10",
      images: "/food/f1.jpg",
    },
  ]);
  const [slide, setSlide] = useState(0);

  const nextSlide = () => {
    console.log(category.length);
    if (category.length - 8 == slide) return false;
    setSlide(slide + 3);
  };

  const privSlide = () => {
    if (slide == 0) return false;
    setSlide(slide - 3);
  };
  return (
    <>
      <div className="max-w-[1200px] mx-auto">
        <div className="flex my-3 items-center justify-between">
          <div className="text-[25px] font-bold">What's on your mind?</div>
          <div className="flex ">
            <div
              className="justify-center items-center cursor-pointer flex w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2"
              onClick={nextSlide}
            >
              <FaArrowRight />
            </div>
            <div
              className="justify-center items-center cursor-pointer flex w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2"
              onClick={privSlide}
            >
              <FaArrowLeft />
            </div>
          </div>
        </div>
        <div className="flex overflow-hidden">
          {category.map((item, i) => {
            return (
              <div
                style={{
                  transform: `translateX(-${slide * 100}%)`,
                }}
                className="w-[150px] shrink-0  duration-500"
              >
                <img
                  src={item.images}
                  alt=""
                  className="w-[130px] rounded-full"
                />
                <div className="text-center"> {item.name}</div>
              </div>
            );
          })}
        </div>
        <hr className="my-9 border-[2px]"/>
      </div>
    </>
  );
}
export default Category;
