/*
1.Declare an array named 'teaFlavors' that contains the strings `"green tea"`,`"black tea"`, and `"oolong tea"`.
    access the first element of the array and store it in a variable named `firstTea`.
*/
/* answer ->
let teaFlavors = ["green tea","black tea","oolong tea"]

let firstTea = teaFlavors[0];
console.log(firstTea);
*/

/*
Declare an array named `cities` containing `"london"`,`"Tokyo"`,`"Paris"`, and `"New York"`.
    access the third element of the array and store it in a variable named `favoroteCity`.
*/
/* answer ->
   let cities = ["London","Tokyo","paris","New York"];
   let favoroteCity = cities[2];
   console.log(favoroteCity); 
   */

/*
3.You have an array named `teaTypes` containing `"herbal tea"`,`"white tea"`, and `"Masala Tea"`.
    change the second element of the array to `jasmine tea`
    */
   /*
   let teaTypes = ["herbal tea","White tea","Masala Tea"];
   teaTypes[1] = "jasmine tea";

   console.log(teaTypes);

   */
/*
4.Declare an array named `citiesVisited` containing `"Mumbai"`, and `"Sydney"`.
    Add `"Berlin "` to the array using `push` method.*/
    /* Answer->
    let citiesVisited = ["Mumbai","Sydney"];
    citiesVisited.push("Berlin");
    console.log(citiesVisited);
    */


/*
5. You have an array named `teaOrders` with `"chai"`, `"iced tea"`, `"matcha"`, and `"earl grey"`. 
   Remove the last element of the array using the `pop` method and store it in a variable named `lastOrder`.*/
/* answer ->
let teaOrders = ["chai","iced tea","matcha","earl grey"];
teaOrders.pop();
console.log(teaOrders);
*/


/*
6. You have an array named `popularTeas` containing `"green tea"`, `"oolong tea"`, and `"chai"`. 
   Create a soft copy of this array named `softCopyTeas`.
*/
/* answer -->
let popularTeas = ["green tea","oolong tea","chai"];
let softCopyTeas = popularTeas;
popularTeas.pop();
console.log(softCopyTeas);
console.log(popularTeas);
*/

/* 
7. You have an array named `topCities` containing `"Berlin"`, `"Singapore"`, and `"New York"`. 
   Create a hard copy of this array named `hardCopyCities`.
*/
/* answer -->
let topCities = ["Berlin","singapore","New York"];
let hardCopyCities = [...topCities];
//let hardCopyCities = topCities.slice();
topCities.pop();
console.log(hardCopyCities);
*/

/* 
8. You have two arrays: `europeanCities` containing `"Paris"` and `"Rome"`, and `asianCities` containing `"Tokyo"` and `"Bangkok"`. 
   Merge these two arrays into a new array named `worldCities`.
*/
/* answer -->
let europeanCities = ["Paris","Rome"];
let asianCities = ["Tokyo","Bangkok"];

let worldCities = europeanCities.concat(asianCities);

console.log(worldCities);
*/

/* 
9. You have an array named `teaMenu` containing `"masala chai"`, `"oolong tea"`, `"green tea"`, and `"earl grey"`. 
   Find the length of the array and store it in a variable named `menuLength`.
*/
/* ANSWER-->
let teaMenu = ["Masala Tea","Oolang tea","green tea","earl tea"];
let menuLength = teaMenu.length;
   */
  
/* 
10. You have an array named `cityBucketList` containing `"Kyoto"`, `"London"`, `"Cape Town"`, and `"Vancouver"`. 
    Check if `"London"` is in the array and store the result in a variable named `isLondonInList`.
*/

let cityBucketList = ["Kyoto", "London", "Cape Town", "Vancouver"];
let isLondonInList = cityBucketList.includes("London");
console.log(isLondonInList);