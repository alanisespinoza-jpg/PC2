import { useEffect, useState} from "react";
import api from "@/services/api";
import { getErrorMessage } from "@/utils/getErrorMessage";
import type { Product, PagedResponse } from "@/types/producto";


const Dashboard = () => {
    const [products, setProducts] = useState<Product[]> ([]);
    const [page, setPage] = useState(0);
    const[totalPages, setTotalPages] = useState(0);
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState("");

    useEffect(() =>{
    const fetchProducts = async() => {
        setLoading(true);
        try{
            const response = await api.get<PagedResponse<Product>>("/products",{params:{page, size:10},
            });
            setProducts(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch(err){
            setError(getErrorMessage(err, "Error al cargar productos"));
        } finally{
            setLoading(false);
        }
    };
    fetchProducts();

}, [page]);
if(loading) return <p>Cargando...</p>
if(error) return <p>{error}</p>

return (
    <div>
        {products.length===0 && <p>No hay productos</p>}
        {products.map((product)=>(
            <div key={product.name}>
                <p> {product.name} - {product.description} - s/ {product.price} - stock: {product.stock} - {product.availability}</p>
                </div>
        ))}
        <div>
            <button onClick = {()=> setPage((p)=> p-1)} disabled = {page===0}>
                Previous
            </button>
            <span> Pagina {page+1} de {totalPages}</span>
            <button onClick = {()=> setPage((p)=> p+1)} disabled = {page+1>= totalPages}>
                Next
            </button>
        </div>
    </div>
);

};

export default Dashboard;