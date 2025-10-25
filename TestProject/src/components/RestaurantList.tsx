import axios from "axios";
import { useState, useEffect } from "react";
import React from "react";
import RestaurantCard from "./RestaurantCard";

interface RestaurantDataType {
    id: number;
    image: string;
    name: string;
    category: string;
    promotion: string;
    description: string;
    date: string;
    party: number;
}

const RestaurantList: React.FC = () => {
    const [restaurants,setRestaurants] = useState<RestaurantDataType[]>([]);
    const [loading , setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetc้hData = async () => {
            try {
                setLoading(true);
                const response = await axios.get<RestaurantDataType[]>("/restaurantData.json")
                console.log(response.data);
                setRestaurants(response.data);
            } catch (error: unknown) {
                console.log('Failed to fetch', error);
            } finally {
                setLoading(false);
            }
        };
        fetc้hData();
    },[]);
    if(loading) {
        return <p>loading</p>
    }
    return (
        <div className="flex gap-4 grid-cols-3 p-12 ">
            {restaurants.map((r) => (
                <RestaurantCard 
                key = {r.id}
                image = {r.image}
                name = {r.name}
                category= {r.category}
                promotion={r.promotion}
                description={r.description}
                date={r.date}
                party={r.party}
                />
            ))}
        </div>
    )
}

export default RestaurantList;
