import {useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faRightToBracket} from "@fortawesome/free-solid-svg-icons";
// import IconButton from "@mui/material/IconButton";
// import Tooltip from "@mui/material/Tooltip";
import Stack from "@mui/joy/Stack";
import {Button} from "@mui/material";
import Typography from "@mui/material/Typography";
import { Link } from "@tanstack/react-router";

export default function LoginIcon(){
    const [isHoveredLogin, setIsHoveredLogin] = useState(false);

    <FontAwesomeIcon icon={faRightToBracket} />

    return(
        <Stack direction="row" spacing={2}>
            <Link to="/Login" style={{color:"inherit"}}>
            <Button
                variant="outlined"
                    color="inherit"
                    // sx={{colour:"#707070"}}
                    onMouseEnter={() => (setIsHoveredLogin(true))}
                    onMouseLeave={() => (setIsHoveredLogin(false))}
                    startIcon= {isHoveredLogin
                        ? <FontAwesomeIcon size="xs" icon={faRightToBracket} beat style={{color: "#707070",}}/>
                        : <FontAwesomeIcon size="xs" icon={faRightToBracket} style={{color: "#707070",}}/>
                    }>
                <Typography sx={{color:"#707070", fontWeight: 700, textTransform: 'capitalize'}}>Login</Typography>
            </Button>
            </Link>
        </Stack>
    )
}

