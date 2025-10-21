import React from "react";
import '../css/template.css';
import Header from "../components/Header";
import Cover from "../images/Hero  Section.png";
import Breakfest from "../icons/breakfest.png";
import Lunch from "../icons/lunch.png";
import Dinner from "../icons/dinner.png";
import Dessert from "../icons/dessert.png";
import Bite from "../icons/quick bite.png";
import ArrowLeft from "../icons/Arrow Left.png";
import ArrowRight from "../icons/Arrow Right.png";
import Tag from "../images/Tag.png";
import Food1 from "../images/chicken.png";
import Food2 from "../images/chocolate.png";
import Food3 from "../images/Recipe Image1.png";
import Food4 from "../images/Recipe Image-111.png";
import Food5 from "../images/Recipe Image-222.png";
import Food6 from "../images/Recipe Image-333.png";
import Food7 from "../images/Recipe Image-444.png";
import Food8 from "../images/Recipe Image-5.png";
import Image1 from "../images/About us Image.png";
import Image2 from "../images/Recipe Card.png";
import Image3 from "../images/Recipe Card-1.png";
import Footer from "../components/Footer";

function Template() {
     return (
          <div className="container mx-auto p-4">
               <Header />
               <div className="w-full relative text-center flex flex-col items-center">
                    <img src={Cover} alt="Delicious Food" className="z-0 absolute w-full h-96 rounded-2xl" />
                    <div className="text-white koulen text-6xl pt-16 w-1/2 z-10">Unleash Culinary Excellence</div>
                    <div className="text-white text-sm mt-1 font-semibold z-10">
                         <div className="">Explore a world of falvors, discover</div>
                         <div className="">handcrafted recipes, and let the aroma of</div>
                         <div className="">our passion for cooking fill your kitchen</div>
                    </div>
                    <button className="bg-orange-500 mt-5 rounded-full p-2 cursor-pointer koulen z-10">Explore Recipes</button>
               </div>
               <div dir="rtl" className="w-full bg-cyan-200 rounded-2xl mt-24 relative">
                    <div dir="rtl" className="py-8 pr-8 w-1/3">
                         <div className="flex flex-row-reverse items-center justify-between mt-5 koulen text-xl text-gray-600">
                              <img src={Breakfest} className="" />
                              <div className="">Breakfest</div>
                         </div>
                         <hr className="my-3 border-gray-400" />
                         <div className="flex flex-row-reverse items-center justify-between mt-5 koulen text-xl text-gray-600">
                              <img src={Lunch} className="" />
                              <div className="">Lunch</div>
                         </div>
                         <hr className="my-3 border-gray-400" />
                         <div className="flex flex-row-reverse items-center justify-between mt-5 koulen text-xl text-gray-600">
                              <img src={Dinner} className="" />
                              <div className="">Dinner</div>
                         </div>
                         <hr className="my-3 border-gray-400" />
                         <div className="flex flex-row-reverse items-center justify-between mt-5 koulen text-xl text-gray-600">
                              <img src={Dessert} className="" />
                              <div className="">Dessert</div>
                         </div>
                         <hr className="my-3 border-gray-400" />
                         <div className="flex flex-row-reverse items-center justify-between mt-5 koulen text-xl text-gray-600">
                              <img src={Bite} className="" />
                              <div className="">Quick Bite!</div>
                         </div>
                         <hr className="my-3 border-gray-400" />
                    </div>
                    <div dir="ltr" className="absolute top-1/4 left-5 w-1/3">
                         <div className="text-sm text-white bg-red-500 w-fit py-0.5 px-2 rounded-full">Explore</div>
                         <h1 className="mt-2 text-6xl font-bold koulen">Our Diverse Palette</h1>
                         <div className="text-gray-500 mt-2">If you are a breakfast enthusiast, a connoisseur of savory, or on the lookout for irresistible desserts, our curated selection has something to satisfy every palate.</div>
                         <button className="mt-10 border-gray-500 text-gray-500 border-2 py-0.5 px-5 rounded-full koulen">See More</button>
                    </div>
               </div>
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
               <div className="flex flex-col items-center mt-24">
                    <div className="bg-red-400 text-white rounded-full py-0.5 px-2">Recipes</div>
                    <div className="text-6xl w-1/3 text-center koulen mt-2">EMBARK on a Journey</div>
                    <div className="text-gray-500">With our diverse collection of recipes we have something to satisfy every palate.</div>
                    <div className="flex justify-between w-2/3 my-10 koulen">
                         <button className="bg-green-500 text-gray-800 border-2 border-gray-600 py-0.5 px-5 rounded-full">All</button>
                         <button className="text-gray-500 border-2 border-gray-400 py-0.5 px-5 rounded-full hover:text-gray-800 hover:border-gray-600">Vegan</button>
                         <button className="text-gray-500 border-2 border-gray-400 py-0.5 px-5 rounded-full hover:text-gray-800 hover:border-gray-600 duration-300">Breakfast</button>
                         <button className="text-gray-500 border-2 border-gray-400 py-0.5 px-5 rounded-full hover:text-gray-800 hover:border-gray-600 duration-300">Lunch</button>
                         <button className="text-gray-500 border-2 border-gray-400 py-0.5 px-5 rounded-full hover:text-gray-800 hover:border-gray-600 duration-300">Dinner</button>
                         <button className="text-gray-500 border-2 border-gray-400 py-0.5 px-5 rounded-full hover:text-gray-800 hover:border-gray-600 duration-300">Dessert</button>
                         <button className="text-gray-500 border-2 border-gray-400 py-0.5 px-5 rounded-full hover:text-gray-800 hover:border-gray-600 duration-300">Quick Bite!</button>
                    </div>
                    <div className="grid grid-cols-3 gap-y-5 gap-x-3">
                         <div className="bg-white rounded-3xl">
                              <div className="relative">
                                   <img src={Food3} className="w-full" />
                              </div>
                              <div className="text-2xl font-bold ml-2">Savory Herb-Infused Chicken</div>
                              <div className="ml-2 text-gray-500">Indulge in the rich and savory symphony of flavors with our Savory Herb-Infused Chicken</div>
                              <div className="flex justify-between px-2 py-2 items-center">
                                   <div className="koulen text-sm">40 Min - Easy PREP - 3 Serves</div>
                                   <button className="text-gray-500 border-2 rounded-full border-gray-500 koulen py-0.5 px-2">View Recipe</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl">
                              <div className="relative">
                                   <img src={Food4} className="w-full" />
                              </div>
                              <div className="text-2xl font-bold ml-2">Lemon Garlic Grilled Chicken</div>
                              <div className="ml-2 text-gray-500">Experience the perfect blend of zesty lemon and aromatic garlic with this roasted chicken recipe</div>
                              <div className="flex justify-between px-2 py-2 items-center">
                                   <div className="koulen text-sm">1 Hour - Hard PREP - 4 Serves</div>
                                   <button className="text-gray-500 border-2 rounded-full border-gray-500 koulen py-0.5 px-2">View Recipe</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl">
                              <div className="relative">
                                   <img src={Food5} className="w-full" />
                                   <img src={Tag} className="absolute -bottom-5 right-5" />
                              </div>
                              <div className="text-2xl font-bold ml-2">Quinoa Veggie Stir-Fry</div>
                              <div className="ml-2 text-gray-500">Quick, wholesome, and bursting with flavors, it's perfecct for a healthy weeknight dinner.</div>
                              <div className="flex justify-between px-2 py-2 items-center">
                                   <div className="koulen text-sm">30 Min - Easy PREP - 3 Serves</div>
                                   <button className="text-gray-500 border-2 rounded-full border-gray-500 koulen py-0.5 px-2">View Recipe</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl">
                              <div className="relative">
                                   <img src={Food6} className="w-full" />
                                   <img src={Tag} className="absolute -bottom-5 right-5" />
                              </div>
                              <div className="text-2xl font-bold ml-2">Berry Bliss Smoothie Bowl</div>
                              <div className="ml-2 text-gray-500">This berry smoothie bowl is not only visually appealing but also a powerhouse of antioxidants.</div>
                              <div className="flex justify-between px-2 py-2 items-center">
                                   <div className="koulen text-sm">10 Min - Easy PREP - 2 Serves</div>
                                   <button className="text-gray-500 border-2 rounded-full border-gray-500 koulen py-0.5 px-2">View Recipe</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl">
                              <div className="relative">
                                   <img src={Food7} className="w-full" />
                                   <img src={Tag} className="absolute -bottom-5 right-5" />
                              </div>
                              <div className="text-2xl font-bold ml-2">Spaghetti Aglio e Olio</div>
                              <div className="ml-2 text-gray-500">A minimalist yet flavorful dish with garlic, olive oil, and a hint of red pepper flakes.</div>
                              <div className="flex justify-between px-2 py-2 items-center">
                                   <div className="koulen text-sm">20 Min - Easy PREP - 2 Serves</div>
                                   <button className="text-gray-500 border-2 rounded-full border-gray-500 koulen py-0.5 px-2">View Recipe</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl">
                              <div className="relative">
                                   <img src={Food8} className="w-full" />
                                   <img src={Tag} className="absolute -bottom-5 right-5" />
                              </div>
                              <div className="text-2xl font-bold ml-2">Grilled Veggies with Sauce</div>
                              <div className="ml-2 text-gray-500">Served with a zesty chimichurri sauce its a perfect addition to your outdoor gatherings.</div>
                              <div className="flex justify-between px-2 py-2 items-center">
                                   <div className="koulen text-sm">25 Min - Medium PREP - 6 Serves</div>
                                   <button className="text-gray-500 border-2 rounded-full border-gray-500 koulen py-0.5 px-2">View Recipe</button>
                              </div>
                         </div>
                    </div>
               </div>
               <div className="mt-10 border-2 border-gray-400 rounded-2xl pb-2 flow-root h-5/6 relative">
                    <div className="float-left mt-2 ml-8 w-2/6">
                         <div className="bg-red-500 text-white koulen w-fit py-0.5 px-1.5 rounded-full">About us</div>
                         <div className="koulen text-5xl mt-4 w-2/3">Our Culinary Chronicle</div>
                         <div className="text-gray-500 mt-2 w-5/6 text-base">Our journey is crafted with dedication, creativity, and an unrelenting commitment to delivering delightful culinary experiences. Join us in savoring the essence of every dish and the stories that unfold.</div>
                         <button className="border-2 border-black koulen rounded-full py-1.5 px-8 mt-5">Read More</button>
                    </div>
                    <div dir="rtl" className="flow-root">
                         <img src={Image1} className=" float-right mt-2 mr-2" />
                         <img src={Image2} className="float-right mr-2 mt-2" />
                         <img src={Image3} className="mt-2 absolute bottom-2 left-2 image" />
                    </div>
               </div>
               <Footer />
          </div>
     );
}

export default Template;