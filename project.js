let product = [
  {
    id: 1,
    productName: "mobile",
    image:
      "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/resize-w:460/nothing/494743283/0/wyt4SdtdQ9-lnlZsBTwc-NothingPhone4a-494743283-i-1.jpg",
    price: 40000,
    rating: 4.5,
    color: "white",
    stock: 200,
  },
  {
    id: 2,
    productName: "laptop",
    image:
      "https://m.media-amazon.com/images/I/510uTHyDqGL._AC_UF1000,1000_QL80_.jpg",
    price: 60000,
    rating: 3,
    color: "black",
    stock: 100,
  },
  {
    id: 3,
    productName: "smartWatch",
    image:
      "https://rukmini1.flixcart.com/image/1500/1500/xif0q/smartwatch/n/o/z/-enriched-transparent-original-imah76jstup5zdww.png?q=70",
    price: 2000,
    rating: 4,
    color: "gold",
    stock: 300,
  },
  {
    id: 4,
    productName: "keyboard",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWgiC5752Cv-AMtHTnVwarpAgeRx1Jp8SXUXwGvPLVBeS8m7PXwEqIc5UU&s=10",
    price: 2500,
    rating: 3.5,
    color: "white",
    stock: 100,
  },
  {
    id: 5,
    productName: "mouse",
    image:
      "https://shop.zebronics.com/cdn/shop/files/Zeb-Blanc-100-Black-pic1.jpg?v=1772884342&width=2000",
    price: 1000,
    rating: 5,
    color: "black",
    stock: 250,
  },
  {
    id: 6,
    productName: "television",
    image: "https://m.media-amazon.com/images/I/81pieXC63IL.jpg",
    price: 100000,
    rating: 2,
    color: "black",
    stock: 1000,
  },
  {
    id: 7,
    productName: "powerBank",
    image:
      "https://m.media-amazon.com/images/I/71A6-H2DhyL._AC_UF1000,1000_QL80_.jpg",
    price: 3000,
    rating: 1,
    color: "purple",
    stock: 2000,
  },

  {
    id: 8,
    productName: "charger",
    image:
      "https://m.media-amazon.com/images/I/61aXPAYVhML._AC_UF1000,1000_QL80_.jpg",
    price: 1500,
    rating: 2.5,
    color: "red",
    stock: 150,
  },
  {
    id: 9,
    productName: "car",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPUhP4CMZ6Gyr5IYqjiQa1sHY5lHeQt3-kRDJY99cVA_8SVC-lXZaU5b6y&s=10",
    price: 100000,
    rating: 5,
    color: "black",
    stock: 10,
  },

  {
    id: 10,
    productName: "bike",
    image:
      "https://asset.autocarindia.com/static/bike-images/jawa/all-stars-42-bobber/jawa-all-stars-42-bobber-right-side-view-3.jpg?w=728&q=75&fm=auto",
    price: 1200000,
    rating: 4,
    color: "black",
    stock: 100,
  },
];

let root = document.getElementById("root");

let result = product.map((ele) => {
  return `
    
   <section>
    <h1>${ele.productName}</h1>
    <img src="${ele.image}" />
    <h3>Rating: ${"⭐".repeat(ele.rating)} </h3>
    <h3>price <mark>${ele.price} ₨</mark> </h3>

   </section>
    
    `;
});

root.innerHTML = result;
