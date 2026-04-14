let filters = {
    brightness: {
        value: 100,
        min:0,
        max:200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min:0,
        max:200,
        unit: "%"
    },
    saturation: {
        value: 100,
        min:0,
        max:200,
        unit: "%"
    },
    huerotation: {
        value: 0,
        min:0,
        max:360,
        unit: "deg"
    },
    blur: {
        value: 0,
        min:0,
        max:100,
        unit: "px"
    },
    grayscale: {
        value: 0,
        min:0,
        max:100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min:0,
        max:100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min:0,
        max:100,
        unit: "%"
    },
    invert: {
        value: 0,
        min:0,
        max:100,
        unit: "%"
    },
}

const imageCanvas = document.querySelector("#image-canvas");
const imageinput = document.querySelector("#image-input");
const canvasCTX = imageCanvas.getContext("2d");
const resetBtn=document.querySelector("#reset-btn")
const downloadButton =document.querySelector("#download-btn")
const presetscontainer = document.querySelector(".presets")

let file =null;
let image = null;

const filtersContainer = document.querySelector(".filters");


function createFilterElement(name,unit="%",vlaue,min,max){
    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = vlaue;
    input.id = name;

    const p = document.createElement("p");
    p.innerText = name;

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input",(event)=>{
        filters[name].value = input.value
        applyfilters()
    });

    return div;
}



function createfilters(){
Object.keys(filters).forEach(key => {
    const filterElement = createFilterElement(key,filters[key].unit,filters[key].value,filters[key].min,filters[key].max);
    filtersContainer.appendChild(filterElement);
});
}

createfilters()

imageinput.addEventListener("change",(event)=>{

    file = event.target.files[0];
    const imageplaceholder = document.querySelector(".placeholder");
    imageCanvas.style.display ="block"
    imageplaceholder.style.display = "none";

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = ()=>{
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCTX.drawImage(img,0,0);
        applyfilters();

}});

function applyfilters(){
    if (!image) return;
    canvasCTX.clearRect(0,0,imageCanvas.width,imageCanvas.height)

    canvasCTX.filter = `brightness(${filters.brightness.value}${filters.brightness.unit}) contrast(${filters.contrast.value}${filters.contrast.unit}) saturate(${filters.saturation.value}${filters.saturation.unit}) hue-rotate(${filters.huerotation.value}${filters.huerotation.unit}) blur(${filters.blur.value}${filters.blur.unit}) grayscale(${filters.grayscale.value}${filters.grayscale.unit}) sepia(${filters.sepia.value}${filters.sepia.unit}) opacity(${filters.opacity.value}${filters.opacity.unit}) invert(${filters.invert.value}${filters.invert.unit})` .trim()
    canvasCTX.drawImage(image,0,0)
}



resetBtn.addEventListener("click",()=>{
    filters = {
    brightness: {
        value: 100,
        min:0,
        max:200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min:0,
        max:200,
        unit: "%"
    },
    saturation: {
        value: 100,
        min:0,
        max:200,
        unit: "%"
    },
    huerotation: {
        value: 0,
        min:0,
        max:360,
        unit: "deg"
    },
    blur: {
        value: 0,
        min:0,
        max:100,
        unit: "px"
    },
    grayscale: {
        value: 0,
        min:0,
        max:100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min:0,
        max:100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min:0,
        max:100,
        unit: "%"
    },
    invert: {
        value: 0,
        min:0,
        max:100,
        unit: "%"
    },
}
applyfilters()
filtersContainer.innerHTML =""
createfilters()
})

downloadButton.addEventListener("click",()=>{
    const link =document.createElement("a")
    link.download ="edited-image.png"
    link.href = imageCanvas.toDataURL()
    link.click()
})

const presets = {
    normal: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        huerotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    drama: {
        brightness: 110,
        contrast: 150,
        saturation: 140,
        huerotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 90,
        contrast: 120,
        saturation: 80,
        huerotation: -10,
        blur: 1,
        grayscale: 20,
        sepia: 40,
        opacity: 100,
        invert: 0
    },

    oldschool: {
        brightness: 95,
        contrast: 110,
        saturation: 70,
        huerotation: 0,
        blur: 0,
        grayscale: 40,
        sepia: 60,
        opacity: 100,
        invert: 0
    },

    coolblue: {
        brightness: 100,
        contrast: 110,
        saturation: 120,
        huerotation: 180,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    warm: {
        brightness: 105,
        contrast: 105,
        saturation: 120,
        huerotation: -20,
        blur: 0,
        grayscale: 0,
        sepia: 20,
        opacity: 100,
        invert: 0
    },

    blackwhite: {
        brightness: 100,
        contrast: 120,
        saturation: 0,
        huerotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    faded: {
        brightness: 110,
        contrast: 80,
        saturation: 70,
        huerotation: 0,
        blur: 0,
        grayscale: 10,
        sepia: 10,
        opacity: 90,
        invert: 0
    }
};

Object.keys(presets).forEach(presetsname =>{
    const pressButton = document.createElement("button")
    pressButton.classList.add("btn")
    pressButton.innerText = presetsname
    presetscontainer.appendChild(pressButton)

    pressButton.addEventListener("click",()=>{
       const preset =presets[presetsname]

       Object.keys(preset).forEach(filtername =>{
        filters[filtername].value =preset[filtername]
       })
       applyfilters()
       filtersContainer.innerHTML =""
       createfilters()
    })

})