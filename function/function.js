
// with return with argument=======================================

function name(fullname){     //fullname is parameter(think variable)
    return fullname;
}
let a = name("asam");  //asam is argument(think value)
console.log(a);
// console.log(name("asam"));


function sum (a,b){
    return a+ b;
}

// let q = sum(2,3);
// console.log(q);
console.log(sum(2,3));


// without return without argument=======================================

function sub(){
    console.log("asam");
}
sub();

// with return without argument==========================================
function addd(){
    let o = 5;
    let p = 10;
    let i = 20;
    let w = o + p + i;
    return w;
}
console.log(addd());

//with argument without return===========================================

function add(r,t){
    let c = r + t;
    console.log(c);

}
add(3,7);




