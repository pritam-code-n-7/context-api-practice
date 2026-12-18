import ErrorItem from "@/components/ErrorItem";
import LoadingItem from "@/components/LoadingItem";
import ProductDetailsCard from "@/components/ProductDetailsCard"
import { doFetchProductDetails } from "@/data/ProductsData"
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useParams } from "react-router"


const ProductDetailsPage = () => {
  const {id} = useParams();
  return (
    <div className="flex items-center justify-center w-full">
      <ErrorBoundary fallback={<ErrorItem />}>
        <Suspense fallback={<LoadingItem />}>
          <ProductDetailsCard promise={doFetchProductDetails(`${import.meta.env.VITE_DUMMYJSON_API_URL}/${id}`)}/>
        </Suspense>
     </ErrorBoundary>
    </div>
  )
}

export default ProductDetailsPage