const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({

   name: {
      type: String,
      require: true
   },

   price: {
      type: Number,
      require: true
   },
   descripation: {
      type: String
   },
   category: {
      type: mongoose.Schema.Types.ObjectId,
      require: true
   },
   product_image:{
      type: String,
      default: null
   }
},
   {
      timestamps: true,  //for createAt and updateAt 
   }

);
const product = mongoose.model('product', productSchema);


module.exports = product;