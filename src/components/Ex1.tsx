import { useMemo, useState } from "react"

type CartItem ={
    id: number
    name: string
    price: number
    quantity: number
}
export default function ShoppingCart() {
    const [cartItems, setCartItems] = useState<CartItem[]>([
        { id: 1, name: 'Product 1', price: 10, quantity: 2 },
        { id: 2, name: 'Product 2', price: 20, quantity: 1 },
        { id: 3, name: 'Product 3', price: 30, quantity: 3 },
    ]);
    const totalQuantity = useMemo(() => {
        console.log('Tính tổng số lượng sản phẩm');
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    }, [cartItems]);
    const handleAddToCart = () => {
        setCartItems([...cartItems, { id: 4, name: 'Product 4', price: 40, quantity: 1 }]);
    }

  return (
    <div>
        <h2>Giỏ hàng</h2>
        <p>Số lượng sản phẩm: {totalQuantity}</p>
        <button onClick={handleAddToCart}>Add</button>
    </div>
  )
}
