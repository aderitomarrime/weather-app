import loader from "./images/loader.gif"

class Loader {
    static addLoadingElement() {
        let img  = document.createElement("img")
        img.className = "loader";
        img.src = loader;
        let img2 = img.cloneNode(true);
        let img3 = img.cloneNode(true);

        let divLeft = document.querySelector(".main-containers .left")
        let divRight = document.querySelector(".main-containers .right")
        let boxes = document.querySelector(".next-days .boxes")

        divLeft.textContent = ``;
        divRight.textContent = ``;
        boxes.textContent = ``;

        divLeft.appendChild(img);
        divRight.appendChild(img2);
        boxes.appendChild(img3);
    }

    static removeLoadingElement() {
        let imgs = document.querySelectorAll(".loader");
        let imgsArray = Array.from(imgs);

        imgsArray.forEach((img)=>{
            img.remove();
        })
    }
}

export { Loader }