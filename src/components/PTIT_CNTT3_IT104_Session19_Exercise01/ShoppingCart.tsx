import React, { useMemo } from 'react'

export default function ShoppingCart() {
    const cartItems = [
        {
            id: 1,
            name: "Sản phẩm A",
            price: 100000,
            quantity: 2,
        },
        {
            id: 2,
            name: "Sản phẩm B",
            price: 200000,
            quantity: 1,
        },
    ];

    const totalOrder = useMemo(()=>{
        return cartItems.reduce((acc, currentValue)=>{
            return acc + currentValue.price*currentValue.quantity
        },0)
    },[cartItems])


    return (
        <div>
            <h2>Danh sách sản phẩm trong giỏ hàng</h2>
            <ul>
                {cartItems.map((item, index)=>{
                return <li key={index}>
                    Tên sản phẩm: {item.name}-
                    Giá {item.price}VNĐ-
                    Số lượng {item.quantity}
                </li>
            })}
            </ul>
            <p>Giá trị đơn hàng là: {totalOrder.toLocaleString()}VNĐ</p>
        </div>
    )
}
