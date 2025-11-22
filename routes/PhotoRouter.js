const express = require("express");
const Photo = require("../db/photoModel");
const router = express.Router();

router.post("/", async (request, response) => {
  
});

router.get("/photosOfUser", async (request, response) => {
  const photo = await Photo.find(); 
      response.status(200).json(photo);
});
router.get("/photosOfUser/:id", async (request, response) => {
  const photo = await Photo.findById(request.params.id); 
      response.status(200).json(photo);
});


module.exports = router;
