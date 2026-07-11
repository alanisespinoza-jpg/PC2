export interface Product {
    name: string;
    description: string;
    category:string;
    price: number;
    stock:number;
    imageUrl:string;
    availability:string
}


export interface PagedResponse<T>{
    content:T[];
    totalPages:number;
    totalElements: number;
    number: number;
    size: number;
    numberofElements: number;
}