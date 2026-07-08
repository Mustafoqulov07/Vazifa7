import Product from '../schema/products.schema.js'

class Products {
    async createData(req, res) {
        try {
            const { name } = req.body
            const existName = await Product.findOne({ name })
            if (existName) {
                return res.status(409).json({
                    message: 'Product already exists'
                })
            }

            const product = await Product.create(req.body);
            return res.status(201).json(product)
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: 'Error create on data:',error
            })
        }
    }

    async updateData(req, res) {
        try {
            const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
            return res.status(200).json(product)
        }catch (error) {
            console.log(error)
            return res.status(500).json({
                message: 'Error update on data:',error
            })
        }
    }

    async deleteData(req, res) {
        try {    
            await Product.findByIdAndDelete(req.params.id)
            return res.status(200).json({
                message: 'Product deleted'
            })
        } catch (error) {
            console.log(error)
            return res.status(500).json({
                message: 'Error deleted on data:'
            })
        }
    }

    async getData(req, res) {
        try {
            const product = await Product.find();
            res.status(200).json(product)
        } catch (error) {
            console.log(error)
            return res.status(500).json({
                message: 'Error get on data:',error
            })
        }
    }

    async getByID(req, res) {
        try {
            const product = await Product.findById(req.params.id)
            if (!product) {
                return res.status(404).json({
                    message: 'Product not found:'
                })
            }
            return res.status(200).json(product);
        } catch (error) {
            console.log(error)
            return res.status(500).json({
                message: 'Error get_id on data',error
            })
        }
    }
}

export default new Products()