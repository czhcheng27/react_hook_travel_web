import React from "react";
import { useLocation, useParams } from "react-router-dom";


export const DetailPage: React.FC = () => {
    let location = useLocation()
    let params = useParams()
    // console.log(location);
    // console.log(params);
    return (
        <h1>travel, {params.touristRouteId}</h1>
    )
}