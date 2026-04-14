const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({

   name: {
      type: String
   },

   price: {
      type: Number
   },

   descripation: {
      type: String
   },
   category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: ""
   },
   status: {
      type: String,
      enum: ["active", "inactive"],
      default: 'active'
   },
   category_image:{
      type: String,
      default: null
   }

},
   {
      timestamps: true,  //for createAt and updateAt 
   }
);
const category = mongoose.model('category', categorySchema);


module.exports = category;





