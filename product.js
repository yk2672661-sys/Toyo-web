 let outdata = document.querySelector("#output")
        fetch("text.json")
        .then(function(responsive){
            return responsive.json()
        })
        .then(function(data){
    let output = "";

    for(let product of data){
        output += `
         <div id="all-card">
      <div id="card-seation">
      <img src="Home image/haidan-tEr_DQw972Y-unsplash.jpg" width="250vw" >
      <h1 style="margin-left: 20%; color: black;">Car Toy</h1>
      <p style="color: black;">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cum earum aut qui et quam, accusantium voluptatibus doloribus. Nisi quia nesciunt provident, dolorum cum eaque!</p>
      <button style="margin-left: 28%; margin-bottom: 10px;">Shop Now</button>
    </div>
    
    <div id="card-seation">
      <img src="Home image/eugene-chystiakov-b2V3IxCBwyo-unsplash.jpg" width="250vw" >
      <h1 style="margin-left: 20%; color: black;">Ship Toy</h1>
      <p style="color: black;">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cum earum aut qui et quam, accusantium voluptatibus doloribus. Nisi quia nesciunt provident, dolorum cum eaque!</p>
      <button style="margin-left: 28%;; margin-bottom: 10px;">Shop Now</button>
    </div>
    
    <div id="card-seation">
      <img src="Home image/darryl-brian-rgPRoZt8yg4-unsplash.jpg" width="250vw">
      <h1 style="margin-left: 20%; color: black;">Doll Toy</h1>
      <p style="color: black;">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cum earum aut qui et quam, accusantium voluptatibus doloribus. Nisi quia nesciunt provident, dolorum cum eaque!</p>
      <button style="margin-left: 28%; margin-bottom: 10px;">Shop Now</button>
    </div>
    </div>`
    }

    outdata.innerHTML = output;
})

let image = document.getElementById("the-image")
window.addEventListener("mousemove",function(dets){
    image.style.left = (dets.clientX - 20) + "px"
    image.style.top = (dets.clientY - 15) + "px"
})

const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});