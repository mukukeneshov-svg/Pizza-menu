import React from "react";
import { data } from "../data";
import { useDispatch, useSelector } from "react-redux";
import { addPizza } from "../slice/PizzaSlice";

export const PizzaList = () => {
  const dispatch = useDispatch();
  const { pizzas, totalPrice } = useSelector((state) => state.pizza);

  function plusHandler(item) {
    dispatch(addPizza(item));
  }
  return (
    <div className="pt-10">
      <h1 className="text-orange-800">Totall price:{totalPrice}</h1>

      {data?.map((pizza) => {
        const quan = pizzas.find((el) => el.id === pizza.id);
        console.log(quan);

        return (
          <div
            key={pizza.id}
            className=" bg-gray-400 m-20 flex p-10 rounded-2xl mb-10 justify-between"
          >
            <img width={100} src={pizza.img} alt="." />
            <div>
              <p className="text-xl font-bold">{pizza.name}</p>
              <p className="text-xl font-bold">{pizza.prize}</p>
              <h1>{quan?.summa || 0}</h1>

              <div className="flex gap-5 items-center text-2xl">
                <button className="px-10 py-2 bg-amber-400 rounded-lg">
                  minus
                </button>
                <h1>{quan?.quantity || 0}</h1>
                <button
                  onClick={() => plusHandler(pizza)}
                  className="px-10 py-2 bg-amber-400 rounded-lg"
                >
                  plus
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
