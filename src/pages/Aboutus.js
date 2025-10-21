import React from "react";
import Header from "../components/Header";
import AuthorImage from '../images/Author Image.png';
import { faFacebook, faYoutube, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image1 from '../images/Image.png';
import Image2 from '../images/Image-1.png';
import Image3 from '../images/Image-2.png';
import Image4 from '../images/Image-3.png';
import Image5 from '../images/Image-13.png';
import Image6 from '../images/Image-5.png';
import Image7 from '../images/Image-6.png';
import Image8 from '../images/Image-7.png';
import ArrowLeft from "../icons/Arrow Left.png";
import ArrowRight from "../icons/Arrow Right.png";
import Tag from "../images/Tag.png";
import Food1 from "../images/chicken.png";
import Food2 from "../images/chocolate.png";
import Footer from "../components/Footer";

function Aboutus() {
     return (
          <div className="container mx-auto p-4">
               <Header />
               <div className="flex justify-between mt-20 items-center">
                    <div className="koulen w-2/5">
                         <div className="text-6xl font-black">Welcom to my culinary haven!</div>
                    </div>
                    <div className="w-3/5">
                         <div className=" text-gray-500">
                              Bonjour and welcome to the heart of my kitchen! I'm Isabella Russo, the culinary enthusiast behind this haven of flavors, Cooks Delight. Join me on a gastronomic journey where each dish carries a story, and every recipe is a crafted symphony of taste.
                         </div>
                         <button className="bg-orange-400 koulen rounded-full py-0.5 px-2 mt-5">Explore Recipes</button>
                    </div>
               </div>
               <div className="border-2 border-gray-400 rounded-2xl p-3 mt-10">
                    <div className="flex justify-between">
                         <img src={AuthorImage} className="w-1/2 h-1/2 rounded-2xl" />
                         <div className="w-2/3 mx-5">
                              <h1 className="koulen text-5xl">From Italian Roots To Global Palates</h1>
                              <div className="text-gray-500">
                                   <p className="mt-3">Born and raised in the vibrant culinary landscape of Italy, my journey with food began in the heart of my family's kitchen. Surrounded by the aroma of fresh herbs, the sizzle of pans, and the laughter of loved ones, I developed a deep appreciation for the art of cooking. My culinary education took me from the historic streets of Rome to the bustling markets of Florence, where I honed my skills and cultivated a lover for the simplicity and authenticity of Italian cuisine.</p>
                                   <p className="mt-3">Driven by a relentless curiosity, I embarked on a global culinary exploration, seeking inspiration from the rich tapestry of flavors found in kitchens around the world. From the spicy markets of Marrakech to the sushi stalls of Tokyo, each experience added a unique brushstroke to my culinary canvas.</p>
                                   <p className="mt-3">Whether you're a seasoned home cook or just starting your culinary adventure, I'm delighted to have you here. Let's stir, simmer, and savor the beauty of creating something wonderful together</p>
                                   <p className="mt-3">Warmest regards.</p>
                              </div>
                         </div>
                    </div>
                    <div className="my-3 w-1/2 h-10 border-2 border-black  rounded-full flex items-center px-3 justify-between">
                         <div className="koulen">Follow Me</div>
                         <div className="flex justify-between w-1/6">
                              <a href="#" className="">
                                   <FontAwesomeIcon icon={faFacebook} className="" />
                              </a>
                              <a href="#" className="">
                                   <FontAwesomeIcon icon={faInstagram} className="" />
                              </a>
                              <a href="#" className="">
                                   <FontAwesomeIcon icon={faYoutube} className="" />
                              </a>
                         </div>
                    </div>
                    <div className="grid grid-cols-4 gap-5">
                         <img src={Image1} className="" />
                         <img src={Image2} className="" />
                         <img src={Image3} className="" />
                         <img src={Image4} className="" />
                         <img src={Image5} className="" />
                         <img src={Image6} className="" />
                         <img src={Image7} className="" />
                         <img src={Image8} className="" />
                    </div>
               </div>
               <div className="flex justify-between mt-7">
                    <div className="border-2 border-gray-400 rounded-2xl mt-5 w-full pb-5">
                         <div className="ml-5 mt-8 flex justify-between items-center">
                              <div className="text-6xl koulen">Featured Recipes</div>
                              <div className="flex mr-5">
                                   <img src={ArrowLeft} className="cursor-pointer" />
                                   <img src={ArrowRight} className="cursor-pointer" />
                              </div>
                         </div>
                         <div className="flex justify-between mt-7">
                              <div className="w-6/12 mx-5 bg-white rounded-3xl pb-4">
                                   <div className="relative">
                                        <img src={Food1} />
                                   </div>
                                   <div className="text-3xl koulen my-2 ml-2">Savory Herb-Infused Chicken</div>
                                   <div className="ml-2 text-gray-500">Indulge in the rich and savory symphony of flavors with our Savory Herb-Infused Chicken</div>
                                   <div className="flex justify-between">
                                        <div className="koulen text-sm ml-2 mt-2">40 Min - Easy PREP - 3 Serves</div>
                                        <button className="mr-2 koulen border-2 rounded-full border-gray-500 text-gray-500 py-0.5 px-2">View Recipe</button>
                                   </div>
                              </div>
                              <div className="w-6/12 mx-5 bg-white rounded-3xl pb-4">
                                   <div className="relative">
                                        <img src={Food2} />
                                        <img src={Tag} className="absolute -bottom-5 right-8 w-16 h-16" />
                                   </div>
                                   <div className="text-3xl koulen my-2 ml-2">Decadent Chocolate Mousse</div>
                                   <div className="ml-2 text-gray-500">Dive into the velvety indulgence of our Decadent Chocolate Mousse. A dessert that transcends sweetness!</div>
                                   <div className="flex justify-between">
                                        <div className="koulen text-sm ml-2 mt-2">30 Min - Medium PREP - 4 Serves</div>
                                        <button className="mr-2 koulen border-2 rounded-full border-gray-500 text-gray-500 py-0.5 px-2">View Recipe</button>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
               <Footer />
          </div>
     );
}

export default Aboutus;