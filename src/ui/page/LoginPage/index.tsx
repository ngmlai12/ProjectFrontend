// import * as React from 'react';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import {AppProvider} from '@toolpad/core/AppProvider';
import {SignInPage} from '@toolpad/core/SignInPage';
import {useTheme} from '@mui/material/styles';
import NavBar from "../component/navbar/Navbar.tsx";
import {type FormEvent, useContext, useEffect, useState} from "react";
import Box from "@mui/material/Box";
import {signInWithEmailAndPassword} from "../../../authService/FirebaseAuthService.ts";
import {useNavigate, useRouter} from "@tanstack/react-router";
import {LoginUserContext} from "../../../context/LoginUserContext.tsx";

const providers = [
    {id: 'google', name: 'google'},
    {id: 'apple', name: 'apple'},
    {id: 'facebook', name: 'Facebook'},
    {id: 'credentials', name: 'Email and Password'},
];

function RememberMeCheckbox() {
    const theme = useTheme();

    return (
        <FormControlLabel
            label="Remember me"
            control={
                <Checkbox
                    name="remember"
                    value="true"
                    color="primary"
                    sx={{padding: 0.5, '& .MuiSvgIcon-root': {fontSize: 20}}}
                />
            }
            slotProps={{
                typography: {
                    color: 'textSecondary',
                    fontSize: theme.typography.pxToRem(14),
                },
            }}
        />
    );
}

export default function LoginPage() {
    const router = useRouter();
    const theme = useTheme();
    const [isLoginFailed, setIsLoginFailed] = useState(false);
    const loginUser = useContext(LoginUserContext);
    const nevigate = useNavigate({from: "/Login"})

    const handleSignInEmailAndPassword = async (event: FormEvent) => {
        event.preventDefault();

        const target = event.target as typeof event.target & {

            email: { value: string };
            password: { value: string };
        }
        const email = target.email.value;
        const password = target.password.value;
        console.log(email);
        console.log(password);

        const loginResult = await signInWithEmailAndPassword(email, password);
        if (loginResult) {
            router.history.back();
        } else {
            setIsLoginFailed(true)
        }

    }

    useEffect(()=>{
        if(loginUser){
            nevigate({to:"/"})
        }
    },[loginUser]);

    return (
        <>
            <NavBar/>
            <Box onSubmit={handleSignInEmailAndPassword}>
                <AppProvider theme={theme}>
                    <SignInPage
                        signIn={(provider) => {
                            if (provider.id === 'credentials') {
                                if (isLoginFailed) {
                                    return new Promise((resolve) => {
                                        setTimeout(() => {
                                            resolve({error: 'Invalid Email or Password.'});
                                        }, 300);
                                    });
                                }
                            } else {
                                return new Promise((resolve) => {
                                    setTimeout(() => {
                                        resolve({error: 'This is a mock error message.'});
                                    }, 300);
                                });
                            }
                            return undefined;
                        }}
                        slots={{rememberMe: RememberMeCheckbox}}
                        slotProps={{
                            form: {noValidate: true},
                            emailField: {variant: 'standard', autoFocus: false},
                            passwordField: {variant: 'standard'},
                            submitButton: {variant: 'outlined'},
                            oAuthButton: {variant: 'contained'},
                            rememberMe: {
                                control: (
                                    <Checkbox
                                        name="tandc"
                                        value="true"
                                        color="primary"
                                        sx={{py: 1, px: 0.5, '& .MuiSvgIcon-root': {fontSize: 20}}}
                                    />
                                ),
                                color: 'textSecondary',
                                label: 'I agree with the T&C',
                            },
                        }}
                        providers={providers}
                    />
                </AppProvider>
            </Box>
        </>
    );
}