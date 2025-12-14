const Customer = require('../models/customer')
const mongoose = require('mongoose')


/**
 * GET/
 * Homepage
 */

exports.homepage = async(req, res)=>{

    const messages = await req.consumeFlash('info')
    const locals={
        title: 'NodeJS',
        description: 'Free NodeJS User Management System'
    }

    let perPage = 12
    let page = req.query.page || 1

    try {
        const customers = await Customer.aggregate([{ $sort: {updatedAt: -1}}])
        .skip(perPage*page-perPage)
        .limit(perPage)
        .exec()
        const count = await Customer.count()
        res.render('index',{
            locals,
            customers,
            current: page,
            pages: Math.ceil(count/perPage),
            messages
        })

    } catch (error) {
     console.log(error)  
    }
}




// exports.homepage = async(req, res)=>{

//         const messages = await req.consumeFlash('info')
//         const locals={
//             title: 'NodeJS',
//             description: 'Free NodeJS User Management System'
//         }
//         try {
//             const customers = await Customer.find({}).limit(22)
//             res.render('index', {locals, messages, customers})

//         } catch (error) {
//          console.log(error)   
//         }
// }


/**
 * GET/
 * New Customer Form
 */

exports.addCustomer = async(req, res)=>{
    const locals={
        title: 'Add New Customer - UM',
        description: 'Free NodeJS User Management System'
    }
    res.render('customer/add', locals)
}

/**
 * POST/
 * Create a new Customer Form
 */
exports.postCustomer = async (req, res)=>{

    console.log(req.body)
    const newCustomer = new Customer({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        details: req.body.details,
        tel: req.body.tel,
        email: req.body.email,
    })
    try {
        await Customer.create(newCustomer)
        await req.flash('info', 'New customer has been added.')
        res.redirect("/");
      } catch (error) {
        console.log(error);
      }

}

/**
 * GET/
 *  Customer Data
 */
exports.view = async (req, res) =>{
    try{
        const customer = await Customer.findOne({ _id: req.params.id})
        const locals = {
            title: 'View Customer - UM',
            description: 'Free NodeJS User Management System'
        }
        res.render('customer/view', {
        locals,
        customer}
        )
    }
    catch(error){
        console.log(error)
    }
}

/**
 * GET/
 *  Edit Customer  Data
 */
exports.edit = async (req, res) =>{
    try{
        const customer = await Customer.findOne({ _id: req.params.id})
        const locals = {
            title: 'View Customer - UM',
            description: 'Free NodeJS User Management System'
        }
        res.render('customer/edit', {
        locals,
        customer}
        )
    }
    catch(error){
        console.log(error)
    }


}

/**
 * POST/
 *  Update Customer  Data
 */

exports.editPost = async (req, res) =>{
    try {
        await Customer.findByIdAndUpdate(req.params.id, {

            firstName: req.body.firstName,
            lastName: req.body.lastName,
            tel: req.body.tel,
            details: req.body.details,
            updatedAt: Date.now()
        })(req.params.id)

        await res.redirect(`/`)
        
    } catch (error) {
        console.log(error)
        
    }
}

/**
 * POST/
 * Delete Customer
 */
exports.deleteCustomer = async(req, res)=>{
    try {
        await Customer.deleteOne({_id: req.params.id})
        res.redirect('/')
    } catch (error) {
        connsole.log(error)   
    }   
}


/**
 * GET/
 * Delete Customer
 */
exports.searchCustomer = async(req, res)=>{
    const customer = await Customer.findOne({ _id: req.params.id})
    const locals = {
        title: 'View Customer - UM',
        description: 'Free NodeJS User Management System'
    }
    try{
    let searchTerm = req.body.searchTerm
    const searchNoSpecialChar = searchTerm.replace(/[^a-zA-Z0-0]/g,"")
    const customers = await Customer.find({
        $or: [
            {firstName: { $regex: new RegExp(searchNoSpecialChar,"i")}},
            {lastName: { $regex: new RegExp(searchNoSpecialChar,"i")}},
        ]
    })
    res.render('search', {
        customers,
        locals
    })
    } catch(error){
    console.log(error)

}
}   
