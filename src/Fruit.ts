export class Fruit {
private _name:string;

constructor(name:string) {
    this._name= name;
}

     describe():string{
    return "le fruit choisi est " + this._name;

    }

    get name(): string {
        return this._name;
    }

    set name(value: string) {
        this._name = value;
    }
}