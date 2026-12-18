import axios from "axios";

export async function doFetchProducts(url:string){
    try {
        const res = await axios.get(url);
        console.log(res.data.products);
        return res.data.products;
        
    } catch (error) {
        console.error(error);
        throw error;    
    }
}

export async function doFetchProductDetails(url:string){
    try {
        const res = await axios.get(url);
        console.log(res.data);
        return res.data;
        
    } catch (error) {
        console.error(error);
        throw error;    
    }
}