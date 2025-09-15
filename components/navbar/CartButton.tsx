import React from 'react';
import { HiMiniShoppingCart } from "react-icons/hi2";
import { Button } from '../ui/button';
import Link from 'next/link';

function CartButton() {
  const numItemsInCart = 5;

  return (
    <Button
      asChild
      variant="outline"
      className="relative flex justify-center items-center"
    >
      <Link href="/cart" aria-label={`Cart with ${numItemsInCart} items`}>
        <HiMiniShoppingCart className="w-6 h-6" />
        <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs border border-white">
          {numItemsInCart}
        </span>
      </Link>
    </Button>
  );
}

export default CartButton;
