import bcrypt from 'bcryptjs';

const data = {

    users:[
        {
            name:"Dovydas",
            email: "admin@example.com",
            password: bcrypt.hashSync("123456", 10),
            isAdmin: true,

        },{
            name:"jonh",
            email: "user@example.com",
            password: bcrypt.hashSync("123456", 10),
            isAdmin: false,

        }
    ],

    products: [
        {

            name: "monitorius",
            slug: "qwe",
            category: "screen",
            image: "/images/1.jpg",
            price: 123,
            countInStock: 10,
            brand: "aoc",
            rating: 5,
            numReviews: 10,
            description: "27 inch",
            createdAt: "2026-05-27T00:00:00.000Z",
            updatedAt: "2026-05-27T00:00:00.000Z",
        },
        {

            name: "orkaite",
            slug: "uio",
            category: "virtuve",
            image: "/images/2.jpg",
            price: 123,
            countInStock: 10,
            brand: "electrolux",
            rating: 5,
            numReviews: 10,
            description: "elektrine",
            createdAt: "2026-05-27T00:00:00.000Z",
            updatedAt: "2026-05-27T00:00:00.000Z",
        },
        {

            name: "chalnykas",
            slug: "ytr",
            category: "arbata",
            image: "/images/3.jpg",
            price: 123,
            countInStock: 10,
            brand: "iuy",
            rating: 5,
            numReviews: 10,
            description: "arbaKava",
            createdAt: "2026-05-27T00:00:00.000Z",
            updatedAt: "2026-05-27T00:00:00.000Z",
        },
    ],
};

export default data;