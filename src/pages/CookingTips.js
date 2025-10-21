import React from "react";
import Header from "../components/Header";
import Icon1 from '../icons/Icon.png';
import Icon2 from '../icons/Icon (1).png';
import Icon3 from '../icons/Icon (2).png';
import ArrowLeft from "../icons/Arrow Left.png";
import ArrowRight from "../icons/Arrow Right.png";
import Tag from "../images/Tag.png";
import Food1 from "../images/chicken.png";
import Food2 from "../images/chocolate.png";
import Image1 from '../images/image 900.png';
import Image2 from '../images/image 901.png';
import Image3 from '../images/image 902.png';
import Image4 from '../images/image 903.png';
import Image5 from '../images/image 904.png';
import Image6 from '../images/image 905.png';
import Image7 from '../images/image 1.png';
import Image8 from '../images/image 2.png';
import Image9 from '../images/image 3.png';
import Image10 from '../images/image 4.png';
import Image11 from '../images/image 5.png';
import Image12 from '../images/image 6.png';
import Recipe1 from '../images/Recipe.png';
import Recipe2 from '../images/Recipe 1.png';
import Recipe3 from '../images/Recipe 2.png';
import Footer from "../components/Footer";

function CookingTips() {
     return (
          <div className="container mx-auto p-4">
               <Header />
               <div className="flex justify-between items-center mt-20">
                    <h1 className="koulen text-8xl w-1/2">Our Essential Cooking Tips</h1>
                    <p className="w-1/2 text-gray-500">Welcome to Cooks Delight's treasure trove of cooking wisdom! Whether you're a seasoned chef or just starting your culinary journey, our cooking tips are designed to elevate your skills, enhance your kitchen experience, and bring joy to your cooking adventures.</p>
               </div>
               <div className="flex justify-between items-center px-2 py-7 border-2 border-gray-400 rounded-2xl mt-20">
                    <div className="flex items-center justify-between w-1/3">
                         <img src={Icon1} className="" />
                         <div className="w-3/4">
                              <h3 className="koulen text-red-500 text-xl">Quality Tools</h3>
                              <p className="text-gray-500">Invest in high-quality knives, cutting boards, and cookware.</p>
                         </div>
                    </div>
                    <div className="flex items-center justify-between w-1/3">
                         <img src={Icon2} className="" />
                         <div className="w-3/4">
                              <h3 className="koulen text-red-500 text-xl">Essential Utensils</h3>
                              <p className="text-gray-500">Have a variety of utensils, including spatulas, tongs, and ladles.</p>
                         </div>
                    </div>
                    <div className="flex items-center justify-between w-1/3">
                         <img src={Icon3} className="" />
                         <div className="w-3/4">
                              <h3 className="koulen text-red-500 text-xl">Measuring Accuracy</h3>
                              <p className="text-gray-500">Use measuring cups and spoons for precise ingredient quantities.</p>
                         </div>
                    </div>
               </div>
               <div className="flex justify-between mt-7">
                    <div className="border-2 border-gray-400 rounded-2xl mt-5 w-full pb-5">
                         <div className="ml-5 mt-8 flex justify-between items-center">
                              <div className="text-6xl koulen">Newest Recipes</div>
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
               <div className="mt-10">
                    <div className="flex justify-between items-center">
                         <h1 className="koulen text-4xl">Mastering The Basics</h1>
                         <div className="flex justify-between">
                              <img src={ArrowLeft} className="cursor-pointer" />
                              <img src={ArrowRight} className="cursor-pointer" />
                         </div>
                    </div>
                    <div className="mt-10 grid grid-cols-3 gap-3">
                         <div className="bg-white rounded-3xl">
                              <img src={Image1} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Knife Skills</h2>
                              <p className="p-2 text-gray-500">Unlock the art of precision in your kitchen with proper chopping, dicing, and slicing techniques. Elevate your culinary creations to new heights.</p>
                              <div className="px-2 py-3 flex justify-between items-center">
                                   <div className="koulen">15 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl">
                              <img src={Image2} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Sauteing and Searing</h2>
                              <p className="p-2 text-gray-500">Achieve the perfect sear and elevate flavors in your dishes. Learn the secrets to sauteing like a pro and creating irresistible textures.</p>
                              <div className="px-2 py-3 flex justify-between items-center">
                                   <div className="koulen">20 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl">
                              <img src={Image3} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Roasting Tips</h2>
                              <p className="p-2 text-gray-500">Ensure even cooking and unlock flavorful results with our expert roasting tips. From golden vegetables to succulent meats, master the art of roasting.</p>
                              <div className="px-2 py-3 flex justify-between items-center">
                                   <div className="koulen">25 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl">
                              <img src={Image4} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Prep Workstations</h2>
                              <p className="p-2 text-gray-500">Efficiently organize your kitchen space for chopping, mixing, and cooking. Elevate your efficiency in the heart of your culinary domain.</p>
                              <div className="px-2 py-3 flex justify-between items-center">
                                   <div className="koulen">15 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl">
                              <img src={Image5} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Cleaning as You Go</h2>
                              <p className="p-2 text-gray-500">Maintain a tidy kitchen for stress-free cooking. Learn the art of cleaning as you go, turning every culinary endeavor into a seamless experience.</p>
                              <div className="px-2 py-3 flex justify-between items-center">
                                   <div className="koulen">20 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl">
                              <img src={Image6} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Recipe Modification</h2>
                              <p className="p-2 text-gray-500">Feel confiedent modifying recipes to suit your taste. Explore the art of culinary creativity in crafting dishes uniquely your own.</p>
                              <div className="px-2 py-3 flex justify-between items-center">
                                   <div className="koulen">25 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                    </div>
               </div>
               <div className="bg-cyan-200 rounded-2xl px-5 py-10 mt-10">
                    <div className="flex items-center justify-between">
                         <h1 className="text-5xl font-bold koulen">Nourishing Every Palate</h1>
                         <div className="flex justify-between">
                              <img src={ArrowLeft} className="" />
                              <img src={ArrowRight} className="" />
                         </div>
                    </div>
                    <div className="mt-10 grid grid-cols-3 gap-3">
                         <div className="relative">
                              <img src={Recipe1} className="" />
                              <div className="absolute bottom-0 px-5 text-gray-100">
                                   <h2 className="text-2xl font-bold">Gluten-Free Alternatives</h2>
                                   <p className="mt-2">Explore the world of gluten-free flours and grains, ensuring your dishes cater to a diverse range of dietary preferances.</p>
                                   <div className="px-2 py-3 flex justify-between items-center">
                                        <div className="koulen">25 Min - 01 - Jun 23</div>
                                        <button className="koulen border-2 border-gray-100 rounded-full px-3 py-0.5">Read More</button>
                                   </div>
                              </div>
                         </div>
                         <div className="relative">
                              <img src={Recipe2} className="" />
                              <div className="absolute bottom-0 px-5 text-gray-100">
                                   <h2 className="text-2xl font-bold">Plant-Based Cooking</h2>
                                   <p className="mt-2">Delight in the realm of plant-based cooking with tips for crafting delicious vegetarian and vegan dishes.</p>
                                   <div className="px-2 py-3 flex justify-between items-center">
                                        <div className="koulen">15 Min - 01 - Jun 23</div>
                                        <button className="koulen border-2 border-gray-100 rounded-full px-3 py-0.5">Read More</button>
                                   </div>
                              </div>
                         </div>
                         <div className="relative">
                              <img src={Recipe1} className="" />
                              <div className="absolute bottom-0 px-5 text-gray-100">
                                   <h2 className="text-2xl font-bold">Allergy-Friendly Substitutions</h2>
                                   <p className="mt-2">Discover options for common allergens, ensuring everyone can savor the flavors of your culinary creations.</p>
                                   <div className="px-2 py-3 flex justify-between items-center">
                                        <div className="koulen">15 Min - 01 - Jun 23</div>
                                        <button className="koulen border-2 border-gray-100 rounded-full px-3 py-0.5">Read More</button>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
               <div className="mt-10">
                    <div className="flex justify-between items-center">
                         <h1 className="koulen text-4xl">Tips & Tricks</h1>
                         <div className="flex justify-between">
                              <img src={ArrowLeft} className="cursor-pointer" />
                              <img src={ArrowRight} className="cursor-pointer" />
                         </div>
                    </div>
                    <div className="mt-10 grid grid-cols-3 gap-3">
                         <div className="bg-white rounded-3xl relative pb-14">
                              <img src={Image7} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Fresh vs. Dried Herbs</h2>
                              <p className="p-2 text-gray-500">Discover the nuanced world of herbs. Learn when to opt for the freshness of herbs and when dried variants can amplify your culinary creations.</p>
                              <div className="px-2 py-3 flex justify-between items-center absolute bottom-1 w-full">
                                   <div className="koulen">15 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl relative">
                              <img src={Image8} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Choosing Produce</h2>
                              <p className="p-2 text-gray-500">Selecting ripe fruits and vegetables is an art Explore our insights to ensure optimal taste in every dish.</p>
                              <div className="px-2 py-3 flex justify-between items-center absolute bottom-1 w-full">
                                   <div className="koulen">20 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl relative">
                              <img src={Image9} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Understandin Spices</h2>
                              <p className="p-2 text-gray-500">Enhance flavors by navigating the vast array of spices and seasonings. Uncover the secrets of creating dynamic taste profiles.</p>
                              <div className="px-2 py-3 flex justify-between items-center absolute bottom-1 w-full">
                                   <div className="koulen">25 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl pb-14 relative">
                              <img src={Image10} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Balancing Sweet and Savory</h2>
                              <p className="p-2 text-gray-500">Achieve the perfect symphony of flavors by mastering the art of balancing sweet and savory elements in your dishes</p>
                              <div className="px-2 py-3 flex justify-between items-center absolute bottom-1 w-full">
                                   <div className="koulen">15 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl pb-14 relative">
                              <img src={Image11} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Too Salty? Too Sweet? Fixing Seasoning Issues</h2>
                              <p className="p-2 text-gray-500">Discover quick fixes for seasoning mishaps and ensure your dishes are perfectly balanced.</p>
                              <div className="px-2 py-3 flex justify-between items-center absolute bottom-1 w-full">
                                   <div className="koulen">20 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                         <div className="bg-white rounded-3xl relative">
                              <img src={Image12} className="w-full" />
                              <h2 className="p-2 text-2xl font-bold">Storage Solutions</h2>
                              <p className="p-2 text-gray-500">Keep ingredients fresh and accessible with our storage solutions. Transform your kitchen into an organized oasis.</p>
                              <div className="px-2 py-3 flex justify-between items-center absolute bottom-1 w-full">
                                   <div className="koulen">25 Min - 01 - Jun 23</div>
                                   <button className="koulen border-2 border-black rounded-full px-3 py-0.5">Read More</button>
                              </div>
                         </div>
                    </div>
               </div>
               <Footer />
          </div>
     );
}

export default CookingTips;