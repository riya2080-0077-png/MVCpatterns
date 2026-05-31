const express = require('express');
const {handleGetAllUsers, 
   handleGetUserById, 
    handleupdateUserById,
    handleDeleteUserById,
    handleCreateNewUser} = require('../controllers/controller');

    const router = express.Router();

router.route('/')
.get(handleGetAllUsers)
.post(handleCreateNewUser);


router
.route("/:id")
.get(handleGetUserById)
.patch(handleupdateUserById)
.delete(handleDeleteUserById);

   
module.exports = router;

