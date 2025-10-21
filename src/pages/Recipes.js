import React from "react";
import Header from "../components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";
import ClockImage from '../icons/mdi_timer.png';
import Vector from '../icons/Vector-1.png';
import BagImage from '../icons/Vector.png';
import Food1 from '../images/Chicken1.png';
import Food2 from '../images/Image-8.png';
import Food3 from '../images/Image-15.png';
import Food4 from '../images/Image-9.png';
import Food5 from "../images/chicken.png";
import Food6 from "../images/chocolate.png";
import StartImage from '../icons/Exclude.png';
import AuthorImage from '../images/Author Image2.png';
import ArrowLeft from "../icons/Arrow Left.png";
import ArrowRight from "../icons/Arrow Right.png";
import Tag from "../images/Tag.png";
import Footer from "../components/Footer";

function Recipes() {
     return (
          <div className="container mx-auto p-4">
               <Header />
               <section className="border-2 border-gray-400 rounded-2xl p-10 flow-root">
                    <div className="bg-red-500 koulen text-white rounded-full w-fit mx-auto px-4 py-0.5">Recipe</div>
                    <h1 className="koulen text-7xl w-1/2 text-center mx-auto mt-5">Lemon Garlic Roasted Chicken</h1>
                    <p className="text-gray-500 text-center w-1/2 mx-auto">Welcome to Cooks Delight, where culinary dreams come alive!</p>
                    <p className="text-gray-500 text-center w-1/2 mx-auto">Today, we embark on a journey of flavors with a dish that promises to elevate your dining experience - our Citrus Infusion Delight:</p>
                    <p className="text-gray-500 text-center w-1/2 mx-auto">Lemon Garlic Roasted Chicken.</p>
                    <div className="mt-5 flex justify-between items-center w-1/2 mx-auto koulen">
                         <div className="flex justify-between items-center w-1/6">
                              <img src={ClockImage} className="" />
                              <div className="text-lg">1 Hour</div>
                         </div>
                         <div className="flex justify-between items-center text-5xl bg-black w-2 h-2 rounded-full"></div>
                         <div className="flex justify-between items-center w-1/6">
                              <img src={BagImage} className="" />
                              <div className="text-lg">Hard Prep</div>
                         </div>
                         <div className="flex justify-between items-center text-5xl bg-black w-2 h-2 rounded-full"></div>
                         <div className="flex justify-between items-center w-1/6">
                              <img src={Vector} className="" />
                              <div className="text-lg">4 Serves</div>
                         </div>
                    </div>
                    <img src={Food1} className="w-full h-1/2 mt-5 rounded-3xl" />
                    <div className="float-right w-1/3 mt-16">
                         <div className="bg-white rounded-3xl mt-3 p-5 shadow-xl">
                              <h2 className="text-red-500 text-2xl koulen">Ingredients</h2>
                              <ul className="list-disc pl-5 text-xl">
                                   <li className="">1 whole chicken (about 3-4 pounds)</li>
                                   <li className="">2 lemons, sliced</li>
                                   <li className="">6 cloves garlic, minced</li>
                                   <li className="">2 tablespoons olive oil</li>
                                   <li className="">1 tablespoon dried thyme</li>
                                   <li className="">1 tablespoon dried rosemary</li>
                                   <li className="">Salt and black pepper to taste</li>
                              </ul>
                         </div>
                         <div className="bg-white rounded-3xl mt-3 p-5">
                              <h2 className="text-red-500 text-2xl koulen">Equipment Needed For Preparation</h2>
                              <ul className="list-disc pl-5 font-bold">
                                   <li className="">Roasting pan</li>
                                   <li className="">Meat thermometer</li>
                                   <li className="">Cutting board</li>
                                   <li className="">Kitchen twine</li>
                              </ul>
                         </div>
                         <div className="bg-white rounded-3xl mt-3 p-5">
                              <h2 className="text-red-500 text-2xl koulen">Nutritional Value</h2>
                              <div className="py-3">Per serving (based on a 4-pound chicken):</div>
                              <div className=""><span className="koulen">Calories:</span> ~250</div>
                              <div className=""><span className="koulen">Protein:</span> ~30g</div>
                              <div className=""><span className="koulen">Total Fat:</span> ~13g</div>
                              <div className=""><span className="koulen">Carbohydrates:</span> ~5g</div>
                         </div>
                         <div className="mt-2 text-gray-500 koulen">Note: Nutritational values are approximate and may vary based on specific ingredients and portion sizes.</div>
                    </div>
                    <div className="mt-10 ml-10 w-1/2 text-gray-500">
                         <p className="">Picture succulent chicken infused with the bright notes of lemon and the aromatic richness of garlic. It's a symphony of flavors that will have your taste buds dancing. Join us as we delve into the art of roasting and uncover the secrets behind creating a masterpiece that's not just a meal but a celebration of culinary craftsmanship.</p>
                         <br />
                         <p className="">As you preheat your oven, envision the kitchen filling with the tantalizing aroma of herbs and citrus, setting the stage for a delightful meal that transcends the ordinary. The anticipation builds as the chicken roasts to golden perfection, promising a dining experience that marries simplicity with sophistication. Whether you're a seasoned chef o a kitchen novice, this recipe invites you to become a culinary artist, creating a masterpiece that will leave a lasting impression on your guests and loved ones.</p>
                    </div>
                    <h1 className="ml-10 mt-5 text-3xl font-bold w-1/2">Let's go over the basics-the do's , and the don'ts-for How to Cook a chicken</h1>
                    <h2 className="ml-10 mt-5 koulen text-red-500 text-2xl">Do's:</h2>
                    <h3 className="font-bold text-lg ml-10 mt-5">Thoroughly Clean Hands and Surfaces:</h3>
                    <p className="w-1/2 ml-10 text-gray-500">Before and after handling raw chicken, ensure your hands, utensils, and surfaces are clean to prevent cross-contamination.</p>
                    <h3 className="font-bold text-lg ml-10 mt-5">Use Separate Cutting Boards:</h3>
                    <p className="w-1/2 ml-10 text-gray-500">Dedicate specific cutting boards for raw chicken to avoid the spread of bacteria to other foods.</p>
                    <h3 className="font-bold text-lg ml-10 mt-5">Check Internal Temperature:</h3>
                    <p className="w-1/2 ml-10 text-gray-500">Invest in a reliable meat thermometer to ensure the chicken reaches the safe internal temperature of 165&deg;F (74&deg;C).</p>
                    <h2 className="ml-10 mt-5 koulen text-red-500 text-2xl">Don'ts:</h2>
                    <h3 className="font-bold text-lg ml-10 mt-5">Thaw Chicken at Room Temperature:</h3>
                    <p className="w-1/2 ml-10 text-gray-500">Avoid thawing chicken on the counter. Instead, thaw it in the refrigerator to prevent bacteria growth.</p>
                    <h3 className="font-bold text-lg ml-10 mt-5">Overcrowd the Pan:</h3>
                    <p className="w-1/2 ml-10 text-gray-500">When roasting, ensure the chicken pieces have space between them for even cooking. Overcrowding can lead to unevenly cooked chicken.</p>
                    <h1 className="ml-10 text-5xl koulen py-5">Instructions</h1>
                    <p className="ml-10 text-gray-500 w-1/2">This recipe goes beyond the basics, inviting you to savor the richness of a creamy tomato basil sauce that clings to each strand of perfectly cooked pasta. It's a celebration of simplicity, where every ingredient plays a crucial role in creating a dish that is as comforting as it is delightful.</p>
                    <br />
                    <p className="ml-10 text-gray-500 w-1/2">Allow the chicken to rest for 10 minutes before carving. This brief resting period is essential; it allows the juices to redistribute, ensuring each slice is succulent and bursting with flavor. As you carve into the golden exterior, be prepared for the enticing aroma that fills the air, signaling that your Citrus Infusion Delight is ready to be savored.</p>
                    <h2 className="ml-10 mt-5 koulen text-red-500 text-2xl">Preheat and prepare</h2>
                    <ul className="ml-16 list-disc text-gray-500 w-1/2">
                         <li className="">Preheat your oven to 375&deg;F (190&deg;C).</li>
                         <li className="">Rinse the chicken inside and out, then pat it dry with paper towels.</li>
                    </ul>
                    <h2 className="ml-10 mt-5 koulen text-red-500 text-2xl">Citrus Infusion</h2>
                    <ul className="ml-16 list-disc text-gray-500 w-1/2">
                         <li className="">Carefully lift the skin of the chicken and rub minced garlic directly onto the meat.</li>
                         <li className="">Place lemon slices under the skin, ensuring they cover as much surface as possible.</li>
                    </ul>
                    <img src={Food2} className="ml-10 my-10 w-1/2" />
                    <h2 className="ml-10 mt-5 koulen text-red-500 text-2xl">Herb Blend</h2>
                    <ul className="ml-16 list-disc text-gray-500 w-1/2">
                         <li className="">In a small bowl, mix olive oil, dried thyme, dried rosemary, salt, and black pepper to create a herp-infused mixture.</li>
                         <li className="">Brush the entire chicken with the herp-infused mixture, making evently coated.</li>
                         <li className="">Season the exterior with additional salt and black pepper to taste.</li>
                    </ul>
                    <img src={Food3} className="ml-10 my-10 w-1/2" />
                    <h2 className="ml-10 mt-5 koulen text-red-500 text-2xl">Roast to perfection</h2>
                    <ul className="ml-16 list-disc text-gray-500 w-1/2">
                         <li className="">Place the chicken in a roasting pan, breast side up.</li>
                         <li className="">Roast in the preheated oven for approximately 1 hour or until the internal temperature reaches 165&deg;F (74&deg;C).</li>
                         <li className="">Allow the chicken to rest for 10 minutes before carving.</li>
                         <li className="">Serve with the pan juices and roasted lemon slices for an extra burst of flavor.</li>
                    </ul>
                    <div className="relative w-1/2 h-fit ml-10 my-10">
                         <img src={Food4} className="mb-10" />
                         <img src={StartImage} className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 cursor-pointer" />
                    </div>
                    <h2 className="ml-10 mt-5 koulen text-red-500 text-2xl">Pairing Suggestions</h2>
                    <ul className="ml-16 list-decimal text-gray-500 w-1/2">
                         <li className="">Side Dish: Serve alongside roasted vegetables or a simple green salad.</li>
                         <li className="">Wine: Pair with a crisp white wine or a light rose for a well-balanced meal.</li>
                    </ul>
                    <div className="ml-10 mt-5 w-1/2 text-gray-500"><u className="text-red-500">Roasted Vegetables: </u>The vibrant flavors of the roasted chicken complement beautifully with seasonal vegetables.</div>
                    <div className="ml-10 mt-5 w-1/2 text-gray-500"><u className="text-red-500">Herb-infused Quinoa: </u>Create a wholesome meal by serving it alongside a bed of herb-infused quinoa.</div>
                    <br />
                    <p className="text-gray-500 w-1/2 ml-10">The combination of fresh lemon and aromatic garlic creates a citrus-infused masterpiece that takes the classic roast chicken to a whole new level. The acidity of the lemons not only adds brightness but also helps to tenderize the meat, resulting in a juicy and flavorful dish.</p>
                    <p className="text-gray-500 w-1/2 ml-10">Whether you're hosting a family dinner or looking for a show-stopping centerpiece for a special celebration, this Lemon Garlic Roasted Chicken is the answer. The simplicity of the ingredients allows the natural flavors to shine, making it a versatile and impressive dish.</p>
                    <div className="w-1/5 h-10 border-2 border-black rounded-full flex items-center px-3 justify-between ml-10 my-5">
                         <div className="koulen">Share</div>
                         <div className="flex justify-between w-2/6">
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
                    <br />
                    <hr className="w-3/5 border-gray-400 ml-10" />
                    <br />
                    <div className="w-1/2 flex ml-10 items-center">
                         <div className="">
                              <h2 className="text-gray-600 font-bold">Isabella Russo</h2>
                              <p className="text-gray-500 mt-5">in the world of pots and pans. I'm on a mission to turn every meal into a masterpiece. Cooks Delight is not just a blog; it's a shared space where the love for food transcends boundaries. Here, we celebrate the art of crafting meals that not only nourish the body but also feed the soul.</p>
                              <button className="border-2 border-black koulen rounded-full px-4 py-0.5 mt-5">Learn More</button>
                         </div>
                         <img src={AuthorImage} className="" />
                    </div>
               </section>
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
                                   <img src={Food5} />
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
                                   <img src={Food6} />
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
               <Footer />
          </div>
     );
}

export default Recipes;