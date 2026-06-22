const main= document.querySelector(".main")
const report = main.querySelector(".report");
 export function renderDashboard (data,timeFrame){
  main.innerHTML=""
  main.appendChild(report)
 const view=data.map( function(ele){
    const iconName = ele.title.replace(' ', '-').toLowerCase();
    let label=""
    if (timeFrame==="weekly"){
      label="Last Week";
    }else if(timeFrame==="daily"){
      label="Yesterday"

    }else if(timeFrame==="monthly"){
      label="Last Month"
    }

return`<div class="${iconName}">
        <img src="images/icon-${iconName}.svg" alt="icon-work">
        <div class="card">
          <div class="action">
            <h2>${ele.title}</h2>
            <h3>${ele.timeframes[timeFrame].current} hrs</h3>
          </div>
          <div class="lastTime">
            <img src="images/icon-ellipsis.svg" alt="icon-ellipsis">
            <p>${label}-${ele.timeframes[timeFrame].previous}hrs</p>
          </div>
        </div>
      </div>`

   }

).join('')
main.insertAdjacentHTML('beforeend', view);
}
