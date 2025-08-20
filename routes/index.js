var express = require('express');
const ProductModel = require('../models/Product');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/add-product', function(req, res, next) {
  res.render('add-product');
});

router.post('/add-product-process', function(req, res, next) {
  var productData = {
    pname:req.body.txt1,
    pdetails:req.body.txt2,
    pprice:req.body.txt3
  }

  var mydata = ProductModel(productData)

  mydata.save()
  .then(()=>{
    res.send("Data Added Successfully")
  })
  .catch(err=>res.send("Error "+err))
});

router.get('/display-product', function(req, res, next) {
  ProductModel.find()
  .then((mydata)=>{
    // console.log(mydata)
    res.render('display-product',{mydata:mydata})
  })
  .catch((err)=>console.log(err))
});

router.get('/delete-product/:id', function(req, res, next) {
  var myid = req.params.id
  ProductModel.findByIdAndDelete(myid)
  .then(()=>{
    res.redirect('/display-product')
  })
  .catch((err)=>console.log(err))
});

router.get('/edit-product/:id', function(req, res, next) {
  var myid = req.params.id
  ProductModel.findById(myid)
  .then((mydata)=>{
    // res.redirect('/display-product')
    console.log(mydata)
    res.render('edit-product',{mydata:mydata})
  })
  .catch((err)=>console.log(err))
});

router.post('/update-product-process/:id', function(req, res, next) {
  var myid = req.params.id

    var mydata = {
    pname:req.body.txt1,
    pdetails:req.body.txt2,
    pprice:req.body.txt3
  }
  ProductModel.findByIdAndUpdate(myid,mydata)
  .then(()=>{
    res.redirect('/display-product')
  })
  .catch((err)=>console.log(err))
});
module.exports = router;