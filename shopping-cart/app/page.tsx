'use client'

import { useState, useEffect } from "react"
import Header from "./components/ui/header"
import Footer from "./components/ui/footer"
import AboutSection from "./components/about/about"
import CategoryCard from "./components/categoryCard/page"


const categories = [
    { id: 1, title: "کیت ملی", image: "/Germany.png" },
    { id: 2, title: "کیت باشگاهی", image: "/barcelona.png" },
    { id: 3, title: "کیت کلاسیک", image: "/realclassic.webp" },
    { id: 4, title: "کیت پلیری", image: "/chelsea.png" },
];

export default function Home() {


    return (
        <>
            <Header />


            <main className='[Elite-Sport-Home] w-full flex flex-col items-center'>

                <CategoryCard categories={categories} size="comfy" />
                <AboutSection />







            </main>
            <Footer />

        </>)

}
