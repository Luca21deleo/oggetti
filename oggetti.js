let persona = {
    name : "Luca" ,
    surname : "Patimo" ,
    age : "21",

presentazione: function () {
    console.log(`ciao sono ${this.name} ${this.surname} ed ho ${this.age} anni`);
    
}
}
persona.presentazione()
console.log(persona);
