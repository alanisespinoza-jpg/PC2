import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "@/services/api";
import { getErrorMessage } from "@/utils/getErrorMessage";
import type { Product } from "@/types/producto";

import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CreateProduct = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  const [availability, setAvailability] =
    useState<Product["availability"]>("DISPONIBLE");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      setLoading(true);
      try { await api.post("/products/new", {name, description,category, price, stock, image, availability});
        navigate("/products");
      } catch(err){
            setError(getErrorMessage(err, "Error al crear producto"));
      } finally {
        setLoading(false);
      }
    };

    return (
         <Card>
      <CardHeader>
        <CardTitle> Crear Cuenta</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="flex flex-col gap-4">
          {error && <p className="text-red-600 text-sm">{error}</p>}


          <div className="flex flex-col gap-2">
            <label htmlFor="name">Nombre</label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

            <div className="flex flex-col gap-2">
            <label htmlFor="description">Descripcion</label>
            <Input
              id="descripcion"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

                    <div className="flex flex-col gap-2">
            <label htmlFor="name">Categoria</label>
            <Input
              id="name"
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </div>

                    <div className="flex flex-col gap-2">
            <label htmlFor="name">Price</label>
            <Input
              id="name"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
          
                    <div className="flex flex-col gap-2">
            <label htmlFor="name">Stock</label>
            <Input
              id="name"
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>

          
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
            <Button type= "submit" disabled={loading} className="w-full">
                {loading? "Creando...":"Crear"}
            </Button>
        </CardFooter>
      </form>
    </Card>
  );
};


export default CreateProduct;
  