// import { Productlist } from "../Features/Productlist/Productlist"
// import { Parent } from "../Utilities/Parent"

import { Suspense, lazy } from "react"
import { Loading } from "../Loader/Loading"

const Productlist = lazy(() => import("../Features/Productlist/Productlist"))

export const Products = () => {
    return (
        <div className="products-page">
           

            <Suspense fallback={<center><Loading/></center>}>
                <Productlist />
            </Suspense>
        </div>
    )
}
