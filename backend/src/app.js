
 require("dotenv").config()

const express = require('express');
const cors = require('cors')
const connectDB = require('./config/db');
const authroutes = require('./routes/user/auth.routes');
const categoryroutes= require ('./routes/Admin/category.routes')
const productroutes = require('./routes/Admin/product.routes');
const usercategoryroutes= require('./routes/user/user.category.routes')
const userproductroutes = require('./routes/user/user.product.routes')
const userrouter = require('./routes/user/user.routes');
const orderrouter = require('./routes/Admin/order.routes')
const paymentrouter = require ('./routes/Admin/payment.routes')
const Admindashboard = require ('./routes/Admin/Admindashboard.routes')


const Adminauthrouter = require('./routes/Admin/adminAuth.routes')
const path =require ('path')
const app = express();
const PORT = process.env.PORT || 5000;
 
app.use(express.static(path.join(__dirname,'..','uploads')))
app.use(express.static(path.join(__dirname,'..','public')))

app.use(express.json());
connectDB();
 

app.use(cors());
app.use("/api/admin", Admindashboard);
app.use('/admin',Adminauthrouter)
app.use('/api/auth',authroutes)
app.use('/api/User', userrouter);
app.use('/api/user',categoryroutes)
app.use('/admin/category',categoryroutes);
app.use('/admin/Product',productroutes);
app.use('/api/user',usercategoryroutes);
app.use('/api/user',userproductroutes)
app.use('/admin/order',orderrouter)
app.use ('/admin/payment', paymentrouter)

app.get('/user-panel', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'user-panel.html'));
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

