import {useState} from "react";
import IconButton from "@mui/material/IconButton";
import {faCartShopping} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import Tooltip from "@mui/material/Tooltip";
// import * as React from "react";

export default function ShoppingCartIcon(){
    const [isHoveredCart, setIsHoveredCart] = useState(false);

    return(
        <Tooltip title="View Shopping Cart">
        <IconButton sx={{p: "5px"}}
                    onMouseEnter={()=>(setIsHoveredCart(true))}
                    onMouseLeave={()=>(setIsHoveredCart(false))}>
            {isHoveredCart
                ?<FontAwesomeIcon size="xs" icon={faCartShopping} bounce style={{color: "#707070",}}/>
                :<FontAwesomeIcon size="xs" icon={faCartShopping} style={{color: "#707070",}}/>
            }
        </IconButton>
        </Tooltip>

    )
}