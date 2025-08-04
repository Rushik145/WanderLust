const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js")

const listingScema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
   image: {
    filename: {
      type: String,
      default: "listingimage"
    },
    url: {
      type: String,
      default: "https://images.unsplash.com/photo-1590523278191-995cbcda646b?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max&ixid=eyJhcHBfaWQiOjEyMDd9",
      set: (v) => v === "" 
        ? "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60" 
        : v
    }
  },  
  price: Number,
  location: String,
  country: String,
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref:"Review"
    }
  ]
});

listingScema.post("findOneAndDelete" , async(listing) => {
  if(listing){
    await Review.deleteMany({_id: {$in: listing.reviews} })
  }
} )

const Listing = mongoose.model("Listing", listingScema);

module.exports = Listing;
