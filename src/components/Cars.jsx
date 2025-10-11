const CARS_CONFIG = [
    {
        id: 1,
        name: "Adventure SUV",
        description: "Ready for mountain trails and wild roads.",
        rentalPrice: "₹2800/day",
        rating: 4.4,
        category: "SUV",
        images: "https://example.com/adventure-suv.jpg"
    },
    {
        id: 2,
        name: "Executive Sedan",
        description: "Business class comfort and style.",
        rentalPrice: "₹4200/day",
        rating: 4.7,
        category: "Sedan",
        images: "https://example.com/executive-sedan.jpg"
    },
    {
        id: 3,
        name: "Eco Hatchback",
        description: "Affordable and eco-friendly hatchback.",
        rentalPrice: "₹1600/day",
        rating: 4.1,
        category: "Hatchback",
        images: "https://example.com/eco-hatchback.jpg"
    },
    {
        id: 4,
        name: "Touring Van",
        description: "Perfect for group tours and long journeys.",
        rentalPrice: "₹3400/day",
        rating: 4.3,
        category: "Van",
        images: "https://example.com/touring-van.jpg"
    },
    {
        id: 5,
        name: "Cargo Truck",
        description: "Heavy-duty truck for all your cargo needs.",
        rentalPrice: "₹3700/day",
        rating: 4.2,
        category: "Truck",
        images: "https://example.com/cargo-truck.jpg"
    },
    {
        id: 6,
        name: "Retro Coupe",
        description: "Classic coupe with a retro vibe.",
        rentalPrice: "₹4100/day",
        rating: 4.5,
        category: "Classic",
        images: "https://example.com/retro-coupe.jpg"
    },
    {
        id: 7,
        name: "Mini Electric",
        description: "Small, zippy, and fully electric.",
        rentalPrice: "₹3300/day",
        rating: 4.3,
        category: "Electric",
        images: "https://example.com/mini-electric.jpg"
    },
    {
        id: 8,
        name: "Offroad Pickup",
        description: "Pickup truck built for offroad adventures.",
        rentalPrice: "₹3600/day",
        rating: 4.4,
        category: "Truck",
        images: "https://example.com/offroad-pickup.jpg"
    },
    {
        id: 9,
        name: "Family SUV",
        description: "Spacious SUV for the whole family.",
        rentalPrice: "₹2900/day",
        rating: 4.6,
        category: "SUV",
        images: "https://example.com/family-suv.jpg"
    },
    {
        id: 10,
        name: "Convertible Roadster",
        description: "Feel the wind with this sporty roadster.",
        rentalPrice: "₹5200/day",
        rating: 4.8,
        category: "Convertible",
        images: "https://example.com/convertible-roadster.jpg"
    },
    {
        id: 11,
        name: "Mountain Car",
        description: "Perfect for off-road adventures and rugged terrain.",
        rentalPrice: "₹2500/day",
        rating: 4.5,
        category: "SUV",
        images: "https://example.com/mountain-car.jpg"
    },
    {
        id: 12,
        name: "Desert SUV",
        description: "Built for desert drives and tough conditions.",
        rentalPrice: "₹2700/day",
        rating: 4.4,
        category: "SUV",
        images: "https://example.com/desert-suv.jpg"
    },
    {
        id: 13,
        name: "Urban SUV",
        description: "Spacious and comfortable for city and highway.",
        rentalPrice: "₹2600/day",
        rating: 4.3,
        category: "SUV",
        images: "https://example.com/urban-suv.jpg"
    },
    {
        id: 14,
        name: "Luxury SUV",
        description: "Premium SUV with advanced features and comfort.",
        rentalPrice: "₹3500/day",
        rating: 4.8,
        category: "SUV",
        images: "https://example.com/luxury-suv.jpg"
    },
    {
        id: 15,
        name: "City Car",
        description: "Compact and fuel-efficient, ideal for urban driving.",
        rentalPrice: "₹1500/day",
        rating: 4.2,
        category: "Hatchback",
        images: "https://example.com/city-car.jpg"
    },
    {
        id: 16,
        name: "Luxury Sedan",
        description: "Experience comfort and style with our premium sedan.",
        rentalPrice: "₹4000/day",
        rating: 4.8,
        category: "Sedan",
        images: "https://example.com/luxury-sedan.jpg"
    },
    {
        id: 17,
        name: "Convertible",
        description: "Enjoy the open air with this stylish convertible.",
        rentalPrice: "₹5000/day",
        rating: 4.7,
        category: "Convertible",
        images: "https://example.com/convertible.jpg"
    },
    {
        id: 18,
        name: "Family Van",
        description: "Spacious and comfortable, perfect for family trips.",
        rentalPrice: "₹3000/day",
        rating: 4.3,
        category: "Van",
        images: "https://example.com/family-van.jpg"
    },
    {
        id:19,
        name: "Electric Car",
        description: "Eco-friendly and efficient electric vehicle.",
        rentalPrice: "₹3500/day",
        rating: 4.6,
        category: "Electric",
        images: "https://example.com/electric-car.jpg"
    },
    {
        id: 20,
        name: "Sports Coupe",
        description: "High-performance coupe for speed enthusiasts.",
        rentalPrice: "₹6000/day",
        rating: 4.9,
        category: "Sports",
        images: "https://example.com/sports-coupe.jpg"
    },
    {
        id: 21,
        name: "Mini SUV",
        description: "Compact SUV with great mileage and comfort.",
        rentalPrice: "₹2200/day",
        rating: 4.2,
        category: "SUV",
        images: "https://example.com/mini-suv.jpg"
    },
    {
        id: 22,
        name: "Pickup Truck",
        description: "Strong and reliable for heavy-duty needs.",
        rentalPrice: "₹3200/day",
        rating: 4.4,
        category: "Truck",
        images: "https://example.com/pickup-truck.jpg"
    },
    {
        id: 23,
        name: "Classic Car",
        description: "Vintage style for special occasions and shoots.",
        rentalPrice: "₹4500/day",
        rating: 4.7,
        category: "Classic",
        images: "https://example.com/classic-car.jpg"
    },
    {
        id: 24,
        name: "Hybrid Sedan",
        description: "Fuel-efficient hybrid sedan for eco-conscious drivers.",
        rentalPrice: "₹3800/day",
        rating: 4.5,
        category: "Hybrid",
        images: "https://example.com/hybrid-sedan.jpg"
    },
    {
        id: 25,
        name: "Luxury Limousine",
        description: "Ultimate luxury for events and VIP travel.",
        rentalPrice: "₹9000/day",
        rating: 4.9,
        category: "Limousine",
        images: "https://example.com/luxury-limousine.jpg"
    }
];


    export default CARS_CONFIG;

