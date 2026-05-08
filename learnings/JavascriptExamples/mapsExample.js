
let map = new Map();

map.set("name", "Sagar");
map.set("age", 25);
map.set("city", "Pune");

for( let key of map){

    console.log(key);
}

for (let [key, value] of map){
    console.log(key, ":", value);
}   

map.forEach((value, key) => {
    console.log(key, ":", value);   
})