// const customerList = [];

//  customerList.push(1);
//  customerList.push(2);
//  customerList.push(3);
//  customerList.push(4);

//  let revAr = customerList.reverse();

//  console.log(revAr);

const products = [
    { name: "bun", inStock: true},
    { name: "car", inStock: false},
    { name: "bat", inStock: true},
    { name: "van", inStock: false},
    ];

//finel watch
     
let inStockItems = products.filter(product => product.inStock == false);

let inStockItems = products.fikter(
    function (product) {
        return productFilter(product)
    }
)

function productFilter(product) {
    return product.inStock == true;

}
 console.log(inStockItems); 

 //step 01--------------------------------------

//  function getSum(num1,num2){
//      return num1+num2;
// }
 
// getSum(10,20);

//step 02-------------------------------------

// let getSum = function(num1, num2){
//     return num1 + num2;
// }

// console.log(getSum(10,20));


//step 03------------------------------------------

// let getsum = (num1 , num2) => {
//     return num1 + num2 ;
// }
 
// console.log(getSum(10,20));

//step 04-------------------------------------

// let sample = txtValue => {
//      return txtValue;
//  }

//  console.log(sample("Hi saman")); 

//step 05------------------------------------------

//  let getSum = (num1, num2) => num1+num2;


// console.log(getSum(10,20));

//step 06------------------------------------------------------

// let sample = txtValue => txtValue;


// console.log(sample("Hi saman"));


// const productsList = [
//     { name: "bun", inStock: true },
//     { name: "car", inStock: false },
//     { name: "bat", inStock: true },
//     { name: "van", inStock: false },
// ];


// for(product of productsList){
//      console.log(product);
//  }


// productsList.forEach(product => console.log(product));

// const latterLirst = ["B","A","D","C"];

// let  sortAr = latterLirst.toSorted();

// console.log(sortAr);





// const employSalary = [75000,25000,45000,55000];

//  let newSalaryArry = employSalary.map(salary => salary*2);

//  console.log(newSalaryArry);

//  const studentList = [
//     {id:"001",name: "saman"},
//     {id:"002",name:"kamal"},
//     {id:"003",name:"wimal"},
//     {id:"004",name:"rahal"}

//  ];



// fetch("/customers.json").then(res=>res.json()).then(data=>{
//     console.log(data);


//     let tblTodoList = document.getElementById("tblTodoList");

//     let body=""

//     data.forEach(element => {
//         body+= `
//                 <tr>
//             <td>${element.id}</td>
//             <td>${element.title}</td>
//             <td>${element.userId}</td>
//             <td>${element.completed}</td>
//         </tr>
//         `
//     });

//     tblTodoList.innerHTML=body;


//  fetch('https://fakestoreapi.com/products/1')
//             .then(res=>res.json())            
//             .then(json=>console.log(json))

 










 


