import NavBar from "../component/navbar/Navbar.tsx";
// import {Container} from "@mui/material";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import QuantitySelector from "../component/QuantitySelector";
import {Button} from "@mui/material";
// import mockData from "./response.json";
import {useEffect, useState} from "react";
import type {ProductDto} from "../../../data/product/product.type.ts";
import {useNavigate, useParams} from "@tanstack/react-router";
import {LoadingContainer} from "../component/LoadingContainer";
import {getProductByPid} from "../../../api/productApi.ts";
// import {getProductByPid} from "../../../api/productApi.ts";

export default function ProductDetailPage() {
    const{productId} = useParams({from:"/product/$productId"});
    const navigate = useNavigate({from:"/"});

    const [productDto, setProductDto] = useState<ProductDto|undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);


    const fetchProductByPid = async ()=>{
        try{
            const responseData = await getProductByPid(productId);
            setProductDto(responseData);
            // setProductDto(mockData);
            setIsLoading(false);
        } catch {
            navigate({to: "/error"})
        }
    }

    const handleQuantityMinusOne=()=>{
        if (quantity>1){
            setQuantity((prevState)=>(prevState-1));
        }
    }
    const handleQuantityPlusOne=()=>{
        if (productDto && quantity<productDto.stock){
            setQuantity((prevState)=>(prevState+1));
        }
    }

    useEffect(()=>{
        fetchProductByPid();
    },[]);
    
    return (
        <>
            <NavBar/>
            {productDto&&!isLoading
                ?(<Grid container spacing={4} sx={{m: 4}}>
                        <Grid
                            // size={{xs: 12, sm: 6}}
                        >
                            <Box
                                component="img"
                                sx={{width: "500px"}}
                                src={productDto.imageUrl}
                            />
                        </Grid>
                        <Grid
                            size={{sm: 12, md: 6}}
                            sx={{
                                alignContent: "center",
                                pr: 4
                            }}>
                            <Typography style={{
                                fontWeight: 500,
                                fontSize: "30px",
                            }}>
                                {productDto.name}
                            </Typography>
                            <Typography style={{
                                fontWeight: 400,
                                fontSize: "14px",
                            }}>
                                ${productDto.price.toLocaleString()}
                            </Typography><br/><br/>
                            <Typography style={{
                                fontWeight: 400,
                                fontSize: "14px",
                                whiteSpace: "pre-line"
                            }}>
                                {`${productDto.description}`}
                            </Typography><br/>
                            <Typography style={{
                                fontWeight: 400,
                                fontSize: "14px",
                            }}>
                                {productDto.stock==0
                                    ?"Out of Stock"
                                    :`In stock: ${productDto.stock}`}
                            </Typography>
                            <Box>
                                <QuantitySelector
                                quantity={quantity}
                                handleQuantityMinusOne={handleQuantityMinusOne}
                                handleQuantityPlusOne={handleQuantityPlusOne}/>
                            </Box>
                            <Button disabled={productDto.stock<=0} variant="contained"  sx={{ mt:1, width:"60vh", borderRadius: '20px'}}>
                                Add to Cart
                            </Button>

                        </Grid>
                    </Grid>
                )
                    :(<LoadingContainer/>
                )

            }

        </>
    )

}