const { createApp } = Vue;

createApp({
    data() {
        return {
            currentPage: 'home',
            cart: [],
            selectedBlogPost: null,
            searchQuery: '',
            selectedCategory: '',
            maxPrice: 500,
            checkout: {
                fullName: '',
                email: '',
                address: '',
                city: '',
                zip: '',
                cardName: '',
                cardNumber: '',
                expiry: '',
                cvv: ''
            },
            products: [
                {
                    id: 1,
                    name: 'Bamboo Water Bottle',
                    price: 24.99,
                    category: 'Drinkware',
                    description: 'Eco-friendly bamboo water bottle',
                    image: 'https://via.placeholder.com/200?text=Bamboo+Bottle',
                    rating: 4.8
                },
                {
                    id: 2,
                    name: 'Organic Cotton T-Shirt',
                    price: 34.99,
                    category: 'Apparel',
                    description: '100% organic cotton t-shirt',
                    image: 'https://via.placeholder.com/200?text=Cotton+Shirt',
                    rating: 4.5
                },
                {
                    id: 3,
                    name: 'Natural Soap Bar',
                    price: 8.99,
                    category: 'Personal Care',
                    description: 'Hand-made natural soap with essential oils',
                    image: 'https://via.placeholder.com/200?text=Soap+Bar',
                    rating: 4.9
                },
                {
                    id: 4,
                    name: 'Eco-Friendly Lunch Box',
                    price: 19.99,
                    category: 'Kitchen',
                    description: 'Sustainable bamboo fiber lunch container',
                    image: 'https://via.placeholder.com/200?text=Lunch+Box',
                    rating: 4.6
                },
                {
                    id: 5,
                    name: 'Recycled Backpack',
                    price: 54.99,
                    category: 'Accessories',
                    description: 'Durable backpack made from recycled materials',
                    image: 'https://via.placeholder.com/200?text=Backpack',
                    rating: 4.7
                },
                {
                    id: 6,
                    name: 'Bamboo Cutting Board',
                    price: 29.99,
                    category: 'Kitchen',
                    description: 'Large bamboo cutting board for food prep',
                    image: 'https://via.placeholder.com/200?text=Cutting+Board',
                    rating: 4.8
                }
            ],
            blogPosts: [
                {
                    id: 1,
                    title: 'Why Sustainable Products Matter',
                    author: 'Sarah Green',
                    date: '2026-02-01',
                    excerpt: 'Discover why switching to sustainable products is important for our planet...',
                    content: '<p>Sustainable products are essential for our future. They reduce waste, minimize carbon footprint, and support ethical manufacturing practices. In this article, we explore why making the switch matters and how you can start today.</p><p>From bamboo to recycled materials, sustainable alternatives are available for almost everything you use daily. By choosing these products, you contribute to a healthier planet.</p>'
                },
                {
                    id: 2,
                    title: 'Zero Waste Living Tips',
                    author: 'John Smith',
                    date: '2026-01-25',
                    excerpt: 'Learn practical tips to reduce waste in your daily routine...',
                    content: '<p>Zero waste living doesn\'t have to be all-or-nothing. Start with small changes like using reusable bags, bottles, and containers. Every action counts.</p><p>Some easy swaps: bamboo toothbrushes, natural cleaning products, and meal planning to reduce food waste. Learn more about these changes and how they benefit both your wallet and the planet.</p>'
                },
                {
                    id: 3,
                    title: 'The Impact of Single-Use Plastics',
                    author: 'Emma Wilson',
                    date: '2026-01-15',
                    excerpt: 'Understanding the environmental cost of single-use plastics...',
                    content: '<p>Single-use plastics are a major environmental problem. Every year, millions of tons end up in landfills and oceans, harming wildlife and ecosystems.</p><p>By switching to reusable alternatives, you can significantly reduce your plastic consumption. Join us in this global movement toward sustainability.</p>'
                }
            ]
        };
    },
    computed: {
        categories() {
            return [...new Set(this.products.map(p => p.category))];
        },
        filteredProducts() {
            return this.products.filter(product => {
                const matchesSearch = product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                                     product.description.toLowerCase().includes(this.searchQuery.toLowerCase());
                const matchesCategory = !this.selectedCategory || product.category === this.selectedCategory;
                const matchesPrice = product.price <= this.maxPrice;
                return matchesSearch && matchesCategory && matchesPrice;
            });
        },
        featuredProducts() {
            return this.products.slice(0, 3);
        },
        cartSubtotal() {
            return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        },
        cartTax() {
            return this.cartSubtotal * 0.1;
        },
        cartShipping() {
            return this.cartSubtotal > 0 ? (this.cartSubtotal > 100 ? 0 : 10) : 0;
        },
        cartTotal() {
            return this.cartSubtotal + this.cartTax + this.cartShipping;
        }
    },
    methods: {
        addToCart(product) {
            const existingItem = this.cart.find(item => item.id === product.id);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                this.cart.push({ ...product, quantity: 1 });
            }
            alert(`${product.name} added to cart!`);
        },
        removeFromCart(index) {
            this.cart.splice(index, 1);
        },
        increaseQuantity(index) {
            this.cart[index].quantity++;
        },
        decreaseQuantity(index) {
            if (this.cart[index].quantity > 1) {
                this.cart[index].quantity--;
            } else {
                this.removeFromCart(index);
            }
        },
        viewBlogPost(post) {
            this.selectedBlogPost = post;
        },
        completeOrder() {
            if (!this.checkout.fullName || !this.checkout.email || !this.checkout.address) {
                alert('Please fill in all required fields');
                return;
            }
            alert(`Order placed successfully! Total: $${this.cartTotal.toFixed(2)}\nA confirmation email will be sent to ${this.checkout.email}`);
            this.cart = [];
            this.checkout = {
                fullName: '',
                email: '',
                address: '',
                city: '',
                zip: '',
                cardName: '',
                cardNumber: '',
                expiry: '',
                cvv: ''
            };
            this.currentPage = 'home';
        }
    }
}).mount('#app');