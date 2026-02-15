inteface vehicule{
    make:string,
    model:string,
    year:number,
    start():void
}
class car implements vehicule {
    make :string 
    model:string
    year:number
    start(){
        console.log('engine started');
    }
    constructor(x:string,y:string,z:number){
        this.make=x
        this.model=y
        this.year=z

    }
}
const newcar=new car ("toyota","crh",5)
car.start();