// import NavBar from "../component/Navbar.tsx";
// import DrawerAppBar from "../component/DrawerAppBar.tsx";
// import NavBar from "../component/Navbar.tsx";
import NavBar from "../component/navbar/Navbar.tsx";
import ProductCardContainer from "./component/ProductCardContainer.tsx";
import {useEffect, useState} from "react";
import type {GetAllProductDto} from "../../../data/product/product.type.ts";
import {LoadingContainer} from "../component/LoadingContainer";
// import mockData from "./response.json";
import {useNavigate} from "@tanstack/react-router";
import {getAllProduct} from "../../../api/productApi.ts";
// import ErrorPage from "../component/ErrorPage";
// import {getAllProduct} from "../../../api/productApi.ts";
// import Box from "@mui/material/Box";


export default function ProductListingPage(){
    const [getAllProductDtoList, setGetAllProductDtoList] = useState<GetAllProductDto[]|undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate({from:"/"});


    const fetchAllProduct = async ()=>{
       try{
           const responseData = await getAllProduct();
        setGetAllProductDtoList(responseData);
        // setGetAllProductDtoList(mockData);
        setIsLoading(false);
       } catch {
           navigate({to: "/error"})

       }
    }

    useEffect(()=>{
        fetchAllProduct();
    },[]);

    return(
        <>
            <NavBar/>
            {
                (getAllProductDtoList && !isLoading)
                    ?<ProductCardContainer getAllProductDtoList={getAllProductDtoList}/>
                   :<LoadingContainer/>
            }
        </>
    )
}