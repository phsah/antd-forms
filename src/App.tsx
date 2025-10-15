import './App.css'
import {useEffect, useState} from "react";
import axios from "axios";
import type {IUserItem} from "./types/IUserItem";
import RegisterForm from "./components/RegisterForm";

function App() {
    return (
        <RegisterForm />
    );
}

export default App
