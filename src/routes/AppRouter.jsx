import { BrowserRouter, Route, Routes } from "react-router-dom"

import Layout from "../pages/Layout"
import NoPages from "../pages/NoPages"
import Content from "../pages/Content"


function AppRouter() {


    return (
        <BrowserRouter >
            <Routes>
                <Route path="/faiz-review/" element={<Layout />}>

                    <Route index element={<Content />} />

                    {/* <Route path="/muru/about" element={<AboutMe data={data.about} />} /> */}



                    <Route path="*" element={<NoPages />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRouter