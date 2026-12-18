import ErrorItem from "@/components/ErrorItem";
import LoadingItem from "@/components/LoadingItem";
import ProductListCard from "@/components/ProductListCard"
import { doFetchProducts } from "@/data/ProductsData"
import { Suspense } from "react";
import { ErrorBoundary} from "react-error-boundary";

const ProductsPage = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 p-10">
      <ErrorBoundary fallback={<ErrorItem />}>
      <Suspense fallback={<LoadingItem />}>
      <ProductListCard promise={doFetchProducts(import.meta.env.VITE_DUMMYJSON_API_URL)}/>
      </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default ProductsPage