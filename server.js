//-----------Packaging------------
const express = reuire("express");
const app = express();
//-----------Packaging------------

//--------Routes-------------------
app.get("/greetings/:username", (req, res) => {
    const username = req.params.username
    res.send(`Hello there, ${username}!`);
});


app.get("/roll/:num", (req, res) => {
    const num = parseInt(req.params.num)
    if(num !== num) {
        res.send("You must specify a number!")
    } else {
        res.send(`You rolled a ${num}`)
    }
});


  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

    app.get("/collectibles/:indexNumber", (req, res) => {
    const indexNumber = parseInt(req.params.indexNumber);
    if(indexNumber === 0) {
        res.send(`So you want the ${collectibles[0].name}? For ${collectibles[0].price} it could be yours!`)
        console.log(collectibles[0].name)
        console.log(collectibles[0].price)
    } else if (indexNumber === 1) {
        res.send(`So you want the ${collectibles[1].name}? For ${collectibles[1].price} it could be yours!`)
        console.log(collectibles[1].name)
        console.log(collectibles[1].price)
    } else if (indexNumber === 2) {
        res.send(`So you want the ${collectibles[2].name}? For ${collectibles[2].price} it could be yours!`)
        console.log(collectibles[2].name)
        console.log(collectibles[2].price)
    } else {
        res.send("This item is not yet in stock. Check back soon. ")
    };
  });


      const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];


    app.get("/shoes", (req, res) => {
    console.log(req.query)
    const minPrice = (req.query["min-price"])
    console.log(minPrice)
    const maxPrice = (req.query["max-price"])
    console.log(maxPrice)
    const shoeType = req.query["type"]
    console.log(shoeType)
    let myShoes = [...shoes]// how to make a proper copy of an array
    console.log(myShoes)
if(minPrice != undefined){
    console.log("Entered min-price")
    console.log(myShoes)
    console.log(minPrice)
    myShoes = myShoes.filter(shoe => shoe.price >= parseFloat(minPrice) )
    console.log(myShoes)
} if (maxPrice != undefined) {
    console.log(myShoes)
    console.log(maxPrice)
    myShoes = myShoes.filter(shoe => shoe.price <= maxPrice)
    console.log(myShoes)
} if (shoeType != undefined){
    console.log(myShoes)
    console.log(shoeType)
    myShoes = myShoes.filter(shoe => shoe.type === shoeType)
    console.log(myShoes)
}
res.send(myShoes)
  });

//David helped me a lot on the last exercise - just want to make sure he gets his credit lol..

//--------Routes-------------------

//-------Port Set Up---------------
app.listen(3000, () => {
    console.log("Server is listening on Port 3000!")
});
//-------Port Set Up---------------