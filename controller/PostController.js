import Post from "../model/Post"
class PostController{
    async create(req,res){
        try{
            const {title,author,price,description} = req.body
            const post = await Post.create({title,author,price,description})
        res.json(post)
        }catch(e){
            throw new Error(e)
        }
    }
    async getAll(req,res){
        try{
                await mongoose.connect(db_URL)
                app.listen(port,()=> {
                    console.log(`server work on http://localhost:${port}`);    
                })
                
            }catch(e){
                throw new Error(e)
            }
    }
    async update(req,res){
        try{
            const {id} = req.params
            const {title,author,price,description} = req.body
            const updatepost = await Post.findByIdAndUpdate(id,{title,author,price,description},{new:true})
            res.json(updatepost)
        }catch (e){
            throw new Error(e)
        }
    }
}
export default new PostController