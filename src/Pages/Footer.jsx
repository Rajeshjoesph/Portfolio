import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download } from "lucide-react";


const Footer =()=>{
    return (
        <>
        <footer className="border-t border-black/10 py-8 text-center text-sm text-black/60">
        © {new Date().getFullYear()} Power by <u>Rajesh Kannan </u> 
      </footer>
        </>
    )
}

export default Footer