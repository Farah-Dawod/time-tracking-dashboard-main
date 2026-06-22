import{getData}from'./data.js'
import{renderDashboard}from'./render.js'
const daily=document.querySelector(".daily")
const weekly=document.querySelector(".weekly")
const monthly=document.querySelector(".monthly")
const myData= await getData()

renderDashboard(myData,'daily')

daily.addEventListener("click",function () {
    renderDashboard(myData,'daily')
    console.log("whats wrong")

})
weekly.addEventListener("click",function () {
    renderDashboard(myData,'weekly')
        console.log("whats wrong")


})
monthly.addEventListener("click",function () {
    renderDashboard(myData,'monthly')
    console.log("whats wrong")
})


