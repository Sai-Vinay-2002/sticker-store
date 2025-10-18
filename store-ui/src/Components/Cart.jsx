import React,{useMemo} from "react";
import PageTitle from "./PageTitle";
import { Link } from "react-router-dom";
import CartTable from "./CartTable";
import emptyCartImage from "../assets/util/emptycart.png";
import { useCart } from "../store/cart-content";

export default function Cart() {
  

  const {cart}=useCart();
  const isCartEmpty = useMemo(() => cart.length === 0, [cart.length]);

 

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4 bg-normalbg font-primary">
      <div className="text-center">
        <PageTitle title="Your Cart" />
        { !isCartEmpty?
        
        (
          <>
             <CartTable />
                <div className="flex justify-between mt-8 space-x-4">
                   {/* Back to Products Button */}
                     <Link
                        to="/home"
                      
                     className="py-2 px-4 bg-primary text-white text-xl font-semibold rounded-sm flex justify-center items-center hover:bg-dark transition"
                    >
                    Back to Products
                   </Link>
                     {/* Proceed to Checkout Button */}
                      <button 
                      
                       className="py-2 px-4 bg-primary text-white text-xl font-semibold rounded-sm flex justify-center items-center hover:bg-dark transition"
                        >
                       Proceed to Checkout
                        </button>
                </div>
           </>
        ):
        
        (<><p className="max-w-lg mx-auto text-base my-4 text-gray-600">
          Oops... Your cart is empty. Let's go find some awesome stickers!
        </p>
        <img
          src={emptyCartImage}
          alt="Empty Cart"
          className="max-w-[280px] mx-auto mb-5"
        />
        <Link
          to="/home"
          className="py-2 px-4 bg-primary text-white text-lg font-semibold rounded-sm hover:bg-dark transition"
        >
          Back to Products
        </Link>
        </>)

        }
        
      </div>
    </div>
  );
}

