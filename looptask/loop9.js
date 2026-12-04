// method 1 <===================================

/* 
let fileSizes = [1, 7, 8, 2, 6];

for(let i = 0; i < fileSizes.length; i++){

    if(fileSizes[i] > 5){
        console.log("File Rejected");
    }else{
        console.log("File Accepted");
    }

} */


// method 2 <===================================

let files = [
    {name: "photo.jpg", size: 2},
    {name: "report.pdf", size: 4},
    {name: "video.mp4", size: 8},
    {name: "resume.docx", size: 1}
];

for(let i = 0; i < files.length; i++){

    if(files[i].size > 5){
        console.log(files[i].name + " Rejected");
    }else{
        console.log(files[i].name + " Accepted");
    }

}