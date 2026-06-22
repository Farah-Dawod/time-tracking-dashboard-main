  export async function getData(){
    const respons= await fetch("./data.json")
const data= await respons.json()
console.log(data)
return data
}
