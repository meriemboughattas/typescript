inteface;
vehicule;
{
    make: string,
        model;
    string,
        year;
    number,
        start();
    void ;
}
var car = /** @class */ (function () {
    function car(x, y, z) {
        this.make = x;
        this.model = y;
        this.year = z;
    }
    car.prototype.start = function () {
        console.log('engine started');
    };
    return car;
}());
var newcar = new car("toyota", "crh", 5);
car.start();
