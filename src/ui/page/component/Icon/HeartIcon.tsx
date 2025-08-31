import {useState} from "react";
import IconButton from "@mui/material/IconButton";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faHeart} from "@fortawesome/free-solid-svg-icons";
import Tooltip from "@mui/material/Tooltip";
// import * as React from "react";

export default function HeartIcon(){
    const [isHoveredHeart, setIsHoveredHeart] = useState(false);


    return(
        <Tooltip title="Hi">
        <IconButton sx={{p: "5px"}}
                    onMouseEnter={() => setIsHoveredHeart(true)}
                    onMouseLeave={() => setIsHoveredHeart(false)}
        >
            {isHoveredHeart ? (
                <FontAwesomeIcon size="xs" icon={faHeart} bounce style={{color: "#707070",}} />
            ) : (
                <FontAwesomeIcon size="xs" icon={faHeart} style={{color: "#707070",}}/>
            )}
        </IconButton>
        </Tooltip>
    )
}