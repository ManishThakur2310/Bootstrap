let divCon = document.getElementById("container")
async function apiCall(url) {
    try{
        let res = await fetch(url)
        let ans = await res.json();
        console.log(ans);
        ans?.map((d) => {
        return (
            divCon.innerHTML += `<div class="card" style="width: 17rem; box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;">
            <img src="${d.img}"  alt="">
            <p><b>Name :</b> ${d.name}</p>
            <p><b>Description:</b> ${d.dsc}</p>
            <p><b>Price:</b>${d.price}</p>
            <p><b>Rate: </b>${d.rate}</p>
            <p><b>Country:</b> ${d.country}</p>
            </div>`
        )
    }
    )
    }
    catch(err){
        console.log("Error in fetching data",err);
    }
}

apiCall("https://free-food-menus-api-two.vercel.app/bbqs");