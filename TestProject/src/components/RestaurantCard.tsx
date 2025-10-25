import React from "react";
interface RestaurantProps {

    image: string;
    name: string;
    category: string;
    promotion: string;
    description: string;
    date: string;
    party: number;
}

const RestaurantCard: React.FC<RestaurantProps> = ({
   image, name , category , promotion , description ,date , party
})=> {
    return (
        <div className="flex flex-col w-1/3 rounded-lg bg-white shadow-md">
            <div className="rounded-xl"><img src={image} className="rounded-lg"/></div>
            <section className="flex flex-col p-5">
                <h1 
                className="font-bold text-2xl">{name}</h1>
                <p className="font-semibold text-xl text-red-500">{promotion}</p>
                <p>{description}</p>
                <div className="flex space-x-6 justify-evenly mt-2 mb-2">
                    <p className="text-gray-400">{date}</p>
                    <p className="text-blue-300">{party} Party</p>
                    <p>{category}</p>
                </div>
            </section>
        </div>
    )
}

export default RestaurantCard;