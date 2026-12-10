type Product = {
    id: number;
    title: string;
    price: number;
    image: string;
    category: string;
    description: string;
    rating?: {
        rate: number;
        count: number;
    };
};

type APIProduct = {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
    category: string;
    description: string;
    rating: number;
    reviews?: {
        rating: number;
        comment: string;
        date: string;
        reviewerName: string;
        reviewerEmail: string;
    }[];
};

type ProductResponse = {
    products: APIProduct[];
};

export class ProductService {
    static getProducts = async (): Promise<Product[]> => {
        const response = await fetch(
            "https://dummyjson.com/products?limit=0"
        );

        const data: ProductResponse = await response.json();

        return data.products.map((item) => ({
            id: item.id,
            title: item.title,
            price: item.price,
            image: item.thumbnail,
            category: item.category,
            description: item.description,
            rating: {
                rate: item.rating,
                count: item.reviews?.length ?? 0,
            },
        }));
    };

    static getProductById = async (id: number): Promise<Product | undefined> => {
        const products = await this.getProducts();

        return products.find((item) => item.id === id);
    };
}