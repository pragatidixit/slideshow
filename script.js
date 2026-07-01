let images = [
    "image1.jpg",
    "image2.jpg",
    "image3.jpg",
    "image4.jpg",
    "image5.jpg"
];
let slider = document.querySelector("#slider");
let index = 0;
let interval = setInterval(() => {
    slider.src = images[index];
    index++;
    // if(index == images.length){
    //     index = 0;
    // }
    if(index == 5){
        clearInterval(interval)
        interval = null
    }
},1000);