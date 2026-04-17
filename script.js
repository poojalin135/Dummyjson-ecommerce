// let container = document.getElementById('container');

// async function getData() {
//   let res = await fetch("https://dummyjson.com/products");
//   let { products } = await res.json();
//   console.log(products);
// products.forEach(function(item,idx,array){
// container.innerHTML +=` <div id="card" class="w-[32%] p-2 bg-zinc-900 rounded-xl relative">
//                 <img src="${item.thumbnail}"  class='mx-auto' alt="${item.title}">
//                   <h1 class="text-xl font-semibold my-1">${item.title}</h1>
//                   <p class="bg-white text-black px-2 py-1 rounded-lg text-sm font-semibold absolute top-4 left-6 ">${item.category}</p>
//                   <p class="text-3xl font-semibold text-blue-500">Price :${item.price}</p>
//                   <button class="bg-blue-500 px-4 py-2 rounded-xl my-2 font-semibold">Buy Now </button>
//             </div>`


// });
// }

// getData();


// crete a file product.html namme ki link that with header
// Product wala page pe sara product line by line show karna  hai 
// but in our home page sare product CATAGORY wise chahiyr(jahan exlore top product likha  jaha explor buety product likh ke sare beuty product ko dikhana hai then 
// ek alag heading explore electronic product thn sare electronic product ayengi)
// category wise alag alag chhizzzo ko dikhana hai 
// hint let beautyProducts = product.filter(function(item){
// return item.category =='beauty'})
// category ko  v dynamically nikal using loops

async function getData() {
    let res = await fetch("https://dummyjson.com/products");
    let { products } = await res.json();

    let categoriesContainer = document.getElementById('categories-container');

    // Dynamically get all unique categories using a loop
    let categories = [];
    products.forEach(function(item) {
        if (!categories.includes(item.category)) {
            categories.push(item.category);
        }
    });

    // For each category, filter products and render a section
    categories.forEach(function(category) {

        // Filter products for this category
        let categoryProducts = products.filter(function(item) {
            return item.category === category;
        });

        // Create a nice readable heading from category name
        //  "beauty" → "Beauty", "mens-shirts" → "Mens Shirts"
        let categoryHeading = category
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');

        // Build the section HTML
        let sectionHTML = `
            <section class="mb-12">
                <h2 class="text-2xl font-bold mb-4  pl-4">
                    Explore ${categoryHeading} Products
                </h2>
                <div class="flex gap-4 flex-wrap">
        `;

        categoryProducts.forEach(function(item) {
            sectionHTML += `
                <div class="w-[32%] p-3 bg-zinc-900 rounded-xl relative hover:bg-zinc-800 transition-colors">
                    <img src="${item.thumbnail}" class="mx-auto w-full h-48 object-cover rounded-lg" alt="${item.title}">
                    <p class="bg-blue-500 text-white px-2 py-1 rounded-lg text-xs font-semibold absolute top-5 left-5">${item.category}</p>
                    <h3 class="text-lg font-semibold my-2">${item.title}</h3>
                    <p class="text-2xl font-bold text-blue-400 mb-2">$${item.price}</p>
                    <button class="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-xl font-semibold text-sm transition-colors w-full">Buy Now</button>
                </div>
            `;
        });

        sectionHTML += `</div></section>`;

        categoriesContainer.innerHTML += sectionHTML;
    });
}

getData();