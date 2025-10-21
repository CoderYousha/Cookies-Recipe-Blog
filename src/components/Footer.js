import React from "react";
import Logo from "../images/Logo2.png";
import { faFacebook, faYoutube, faInstagram, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import '../css/footer.css';

function Footer() {
     return (
          <>
               <div className="mt-14 bg-red-500 rounded-2xl overflow-hidden relative flex flex-col items-center py-16">
                    <div className="bg-red-400 absolute rounded-full circle circle-top"></div>
                    <div className="bg-red-400 absolute rounded-full circle circle-bottom"></div>
                    <div className="text-white koulen z-10">Subscribe</div>
                    <div className="text-white text-7xl koulen z-10">Join the fun</div>
                    <div className="text-white text-7xl koulen z-10">Subscribe Now!</div>
                    <div className="text-white w-1/2 text-center z-10">Subscribe to our newsletter of a weekly serving of recipes, cooking tips, and exclusive insights straight to your inbox.</div>
                    <div className="relative w-1/3 mt-10 h-10 z-10">
                         <input placeholder="Email Address" className="w-full h-full rounded-full indent-5" />
                         <button className="absolute top-1/2 right-2 -translate-y-1/2 bg-black text-white koulen rounded-full py-1 px-5">Subscribe</button>
                    </div>
               </div>
               <div className="">
                    <div className="">
                         <div className="">

                         </div>
                    </div>
               </div>
               <br />
               <footer className="bg-black rounded-2xl text-white py-3 px-3">
                    <div className="flex items-center justify-between">
                         <div className="flex">
                              <div className="text-sm w-1/2">Cooks Delight</div>
                              <img src={Logo} className="w-10 h-10" />
                         </div>
                         <div className="flex justify-between w-1/3">
                              <div className="cursor-pointer hover:text-gray-400 duration-300">Home</div>
                              <div className="text-gray-700">|</div>
                              <div className="cursor-pointer hover:text-gray-400 duration-300">Recipes</div>
                              <div className="text-gray-700">|</div>
                              <div className="cursor-pointer hover:text-gray-400 duration-300">Cooking Tips</div>
                              <div className="text-gray-700">|</div>
                              <div className="cursor-pointer hover:text-gray-400 duration-300">About Us</div>
                         </div>
                         <div className="flex justify-between w-1/12">
                              <a href="#" className="">
                                   <FontAwesomeIcon icon={faTiktok} className="" />
                              </a>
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
                    <hr className="my-2 border-gray-700" />
                    <div className="py-2 text-gray-300 text-center">Copyright: &copy; 2024 Cooks Delight.</div>
               </footer>
          </>
     );
}

export default Footer;