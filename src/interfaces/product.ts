interface Product {
    sku : string;
    name: string;
    brand : string;
    quantity : number;
    price : number;
    isActive : boolean;
    category: string;
    imageUrl: string;
    createdAt: string;
}

interface User {
    id : number;
    fullName: string;
    email : string;
    isActive: boolean;
    role: string; 
    address: string;
    createdAt:string;
}