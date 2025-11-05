  const express=require('express');
  const cors=require('cors');
  const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
  const app=express();
  const port=process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

  app.get('/',(req,res)=>{
    res.send('this ervet is running successfully')
  })
// weaqyj0qwErZe1jf
// smartDB
  const uri = "mongodb+srv://smartDB:weaqyj0qwErZe1jf@cluster0.zp20lqj.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run(){
    try{
        await client.connect();
         const db=client.db('smartDB')
         const productsCollections=db.collection('products');
        //  post sections
         app.post('/products',async(req,res)=>{
            const newProducts=req.body;
            const result=await productsCollections.insertOne(newProducts)
            res.send(result)
         })
        //  delet sections
         app.delete('/products/:id',async(req,res)=>{
            const id=req.params.id;
             const query={_id: new ObjectId(id)};
             const result=await productsCollections.deleteOne(query) 
             res.send(result);
         })
        //  pach / update sections
        app.patch("/products/:id",async(req,res)=>{
          const id =req.params.id
 const updateNewProducts=req.body;
const query={_id: new ObjectId(id)};
const update={
  $set:{
    name:updateNewProducts.name,
    price:updateNewProducts.price 
  }
}
const result=await productsCollections.updateOne(query,update)
res.send(result)

        })

        // get sections
        app.get("/products",async(req,res)=>{
          const cursor=productsCollections.find();
          const result= await cursor.toArray();
            res.send(result)
        })

        // gt diea spacific data 
        app.get("/products/:id",async(req,res)=>{
          const id=req.params.id
          const query={_id: new ObjectId(id)};
          const result=await productsCollections.findOne(query)
          res.send(result)
        })

         await client.db("admin").command({ ping: 1 });
         console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally{

    }
}
run().catch(console.dir)


  app.listen(port,()=>{
    console.log(`express srver in Running on : ${port}`);
    
  })

