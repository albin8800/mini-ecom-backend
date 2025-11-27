import Product from '../models/Product.js'

export const getProducts = async (req, res) => {
    try {
        let {
            page = 1,
            limit = 10,
            sort = '-createdAt',
            category,
            maxPrice,
            minPrice,
            search

        } = req.query;

        const query = {};

        if(category) query.category = category;

        if(maxPrice) query.price = { ...query.price, $lte: Number(maxPrice) };
        if(minPrice) query.price = { ...query.price, $gte: Number(minPrice)};

        if(search) query.title = { $regex: search, $options: 'i'};

        const products = await Product.find(query)
        .populate("category", "name")
        .sort(sort)
        .skip(( page - 1 )* limit)
        .limit(Number(limit));

        const total = await Product.countDocuments(query);

        res.status(200).json({
            products,
            total,
            page: Number(page),
            pages: Math.ceil(total / limit)
        })
    } catch (error) {
         res.status(500).json({ message: error.message });
    }
}

export const getProductsById = async (req, res) => {
    try {
        const p = await Product.findById(req.params.id).populate("category", "name");
        if(!p) return res.status(404).json({ message: "Products not found"});
        res.status(200).json(p);
    } catch (error) {
         res.status(500).json({ message: error.message });
    }
}