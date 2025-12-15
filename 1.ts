//type 1
// var add=function(){
//     console.log(10+20);
// }
// let m=add;
// m();
//type 2
// function power(n,b){
//     let pow=1
//     for(var i=1;i<=b;i++){
//         pow*=n;
//     }
//     return pow;
// }
// // console.log(power(2,7));
// type3
// var add2=(a,b)=>{
//     console.log(a+b);
// }
// add2(10,10);
//oops
// interface Product{
//     pid:number;
//     description:string;
//     qty:number;
// }
// const prod:Product={pid:101,description:"abc",qty:10};

// console.log(prod.pid);
// console.log(prod.description);
// console.log(prod.qty);
class Product{
    private pid:number;
    private description:string;
    private qty:number;
    constructor(pid:number,description:string,qty:number){
      this.pid=pid;
      this.description=description;
      this.qty=qty;
    }

print():void{
console.log(this.pid);
console.log(this.description);
console.log(this.qty);
return;
}
}
let P=new Product(101,"aa,10",10);