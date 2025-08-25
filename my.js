function chaneSrcImage(){
  let image = document.getElementById("image-1");
  let nameImage= image.getAttribute("data-name");
  if (nameImage=="panda"){
      image.src = "anh/funny-cat1_part1x1.jpg";
      image.setAttribute("data-name","funny");
  }else if(nameImage=="funny"){
      image.src = "anh/monkey_part1x1.jpg";
      image.setAttribute("data-name","monkey");
  }else{
      image.src = "anh/panda_swap_part1x1.jpg";
      image.setAttribute("data-name","panda");
  }
    checkImages();
}
function chaneSrcImageTwo(){
    let image = document.getElementById("image-2");
    let nameImage= image.getAttribute("data-name");
    if (nameImage=="panda"){
        image.src = "anh/funny-cat1_part2x1.jpg";
        image.setAttribute("data-name","funny");
    }else if(nameImage=="funny"){
        image.src = "anh/monkey_part2x1.jpg";
        image.setAttribute("data-name","monkey");
    }else{
        image.src = "anh/panda_swap_part2x1.jpg";
        image.setAttribute("data-name","panda");
    }
    checkImages();
}
function chaneSrcImageThree(){
    let image = document.getElementById("image-3");
    let nameImage= image.getAttribute("data-name");
    if (nameImage=="panda"){
        image.src = "anh/funny-cat1_part3x1.jpg";
        image.setAttribute("data-name","funny");
    }else if(nameImage=="funny"){
        image.src = "anh/monkey_part3x1.jpg";
        image.setAttribute("data-name","monkey");
    }else{
        image.src = "anh/panda_swap_part3x1.jpg";
        image.setAttribute("data-name","panda");
    }
    checkImages();
}
function chaneSrcImageFour(){
    let image = document.getElementById("image-4");
    let nameImage= image.getAttribute("data-name");
    if (nameImage=="panda"){
        image.src = "anh/funny-cat1_part4x1.jpg";
        image.setAttribute("data-name","funny");
    }else if(nameImage=="funny"){
        image.src = "anh/monkey_part4x1.jpg";
        image.setAttribute("data-name","monkey");
    }else{
        image.src = "anh/panda_swap_part4x1.jpg";
        image.setAttribute("data-name","panda");
    }
    checkImages();
}
function chaneSrcImageFive(){
    let image = document.getElementById("image-5");
    let nameImage= image.getAttribute("data-name");
    if (nameImage=="panda"){
        image.src = "anh/funny-cat1_part5x1.jpg";
        image.setAttribute("data-name","funny");
    }else if(nameImage=="funny"){
        image.src = "anh/monkey_part5x1.jpg";
        image.setAttribute("data-name","monkey");
    }else{
        image.src = "anh/panda_swap_part5x1.jpg";
        image.setAttribute("data-name","panda");
    }
    checkImages();
}
function checkImages() {
    let images = [];
    for (let i = 1; i <= 5; i++) {
        images.push(document.getElementById("image-" + i));
    }

    let firstName = images[0].getAttribute("data-name");
    let allSame = images.every(img => img.getAttribute("data-name") === firstName);

    if (allSame) {
        images.forEach(img => {
            img.style.border = "4px solid red";
            img.style.boxShadow = "0 0 15px red";
        });
    } else {
        images.forEach(img => {
            img.style.border = "none";
            img.style.boxShadow = "none";
        });
    }
}